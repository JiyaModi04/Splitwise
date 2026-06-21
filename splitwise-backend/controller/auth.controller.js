const bcrypt = require("bcrypt");
const { validateCredentials, validateEmailAndPassword, validateEmail} = require("../validations/auth.validation");
const { createUser, emailExistcheck, usernameExistcheck, saveRefreshtoken, getUserByEmail, updateRefreshtoken, removeRefreshtoken, getUserByIdAndToken } = require("../services/auth.service");
const { generateAccesstoken, generateRefreshtoken, verifyRefreshtoken, generateResetToken, verifyResetToken} = require("../utils/token");
const { sendWelcomemail, resetPasswordMail } = require("../utils/mail");

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const postRegisteruser = async (req, res) => {
    try{
        const { username, email, password } = req.body ;

        const error = validateCredentials(req.body);

        if(error){
            return res.status(400).json({
                message : error
            });
        }

        const emailExistinguser = await emailExistcheck(email);

        if(emailExistinguser){
            return res.status(409).json({
                message : "user already exist"
            });
        }

        const usernameExist = await usernameExistcheck(username);

        if(usernameExist){
            return res.status(409).json({
                message : "username already exist"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await createUser(
            username,
            email,
            hashedPassword
        );

        await sendWelcomemail(email, username);

        const accessToken = generateAccesstoken({
            id : newUser.id,
            email
        });

        const refreshToken = generateRefreshtoken(newUser.id);

        await saveRefreshtoken(refreshToken, newUser.id);

        res.cookie(
            "refreshToken",
            refreshToken,
            REFRESH_COOKIE_OPTIONS
        );
        
        return res.status(201).json({
            message : "User Registered Successfully",
            accessToken,
            user : {
                id : newUser.id,
                username,
                email,
            }
        });

    }catch(err){

        console.error(err);

        return res.status(500).json({
            message : "Server Error"
        });

    }
};

const postLoginuser = async (req, res) => {

    try{
        const { email, password } = req.body;

        const error = validateEmailAndPassword(req.body);

        if(error){
            return res.status(400).json({
                message : error
            });
        }

        const result = await getUserByEmail(email);

        if(!result){
            res.status(401).json({
                message : "User not found"
            });
        }

        const user = result;

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const accessToken = generateAccesstoken({
            id: user.id,
            email: user.email,
        });

        const refreshToken = generateRefreshtoken(user.id);

        await updateRefreshtoken(
            user.id,
            refreshToken
        );

        res.cookie(
            "refreshToken",
            refreshToken,
            REFRESH_COOKIE_OPTIONS
        );

        return res.status(201).json({
            message : "User logged in successfully",
            accessToken,
            refreshToken,
            user : {
                id : user.id,
                username : user.username,
                email : user.email,
            }
        });

    }catch(err){
        console.error(err);

        return res.status(500).json({
        message: "Server error"
        });
    }

};

const refreshAccesstoken = async (req, res) => {

    try {

        const refresh_token = req.cookies.refreshToken;

        if (!refresh_token) {
        return res.status(401).json({
            message: "No refresh token"
        });
        }

        const decoded = verifyRefreshtoken(refresh_token);

        const userResult = await getUserByIdAndToken(
            decoded.id,
            refresh_token
        );

        if (!userResult) {
        return res.status(401).json({
            message: "Invalid refresh token"
        });
        }

        const user = userResult;

        const newAccessToken = generateAccesstoken({
            id: user.id,
            email: user.email,
            role: user.role
        });

        return res.json({
            accessToken: newAccessToken
        });

    } catch (err) {

        console.error(err);

        return res.status(401).json({
        message: "Refresh failed"
        });

    }
};

const postLogoutuser = async (req,res) => {

    try {

        const refreshToken = req.cookies.refreshToken;
        console.log(refreshToken);

        if (refreshToken) {
            await removeRefreshtoken(refreshToken);
        }

        console.log(1);

        res.clearCookie(
            "refreshToken",
            REFRESH_COOKIE_OPTIONS
        );


        return res.json({
            message: "Logged out"
        });

    }catch(err){

        console.log(err);

        return res.status(500).json({
            message : err.message
        });
    }
};

const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const error = validateEmail(req.body);

        if(error){
            return res.status(400).json({
                message : error
            });
        }

        const result = await getUserByEmail(email);

        if(!result){
            res.status(401).json({
                message : "User not found"
            });
        }

        const user = result;

        const resetToken = generateResetToken({
            id : user.id,
        });

        await resetPasswordMail(email, resetToken);

        console.log(resetToken);

        return res.json({
            message : "Reset Token generated"
        });

    }catch(err){

        console.log(err);

        return res.status(500).json({
            message : err.message
        });

    }

};

const resetPassword = async (req, res) => {

    try{

        const { email, password } = req.body;

        const token = req.params.token;

        console.log(token);

        const error = validateEmailAndPassword(req.body);

        if(error){
            return res.status(400).json({
                message : error
            });
        }

        const result = await getUserByEmail(email);

        if(!result){
            res.status(401).json({
                message : "User not found"
            });
        }

        const user = result;

        const isMatch = await verifyResetToken(token);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        user.password = hashedpassword;

        await user.save();

        return res.status(200).json({
            message : "Password Reset Successfully"
        });

    }catch(err){

        console.log(err);

        return res.status(500).json({
            message : err.message
        });
    }
};


module.exports = { postRegisteruser, postLoginuser, postLogoutuser, refreshAccesstoken, forgotPassword, resetPassword } ;