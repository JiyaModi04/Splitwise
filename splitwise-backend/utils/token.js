const jwt = require("jsonwebtoken");

const generateAccesstoken = (user) => {
    return jwt.sign(
        user,
        "access_key",
        { expiresIn : "15m" }
    );
};

const generateRefreshtoken = (id) => {
    return jwt.sign(
        { id },
        "refresh_key",
        { expiresIn : "7d" }
    );
};

const generateResetToken = (id) => {
    return jwt.sign(
        { id },
        "reset_key",
        { expiresIn : "15m" }
    );
};

const generateInviteToken = (id) => {
    return jwt.sign(
        { id },
        "invite_key",
        { expiresIn : "15m" }  
    );
};

const verifyRefreshtoken = (token) => {
    return jwt.verify(token , "refresh_key");
};

const verifyResetToken = (token) => {
    return jwt.verify(token, "reset_key");
};

const verifyInviteToken = (token) => {
    return jwt.verify(token, "invite_key");
};

module.exports = {
    generateAccesstoken,
    generateRefreshtoken,
    generateResetToken,
    generateInviteToken,
    verifyRefreshtoken,
    verifyResetToken,
    verifyInviteToken
};

