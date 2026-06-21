const sequelize = require('../config/db');
const User = require("../models/user.model");
const { Op } = require("sequelize");

const createUser = async (username, email, hashedPassword) => {

    const user = await User.create({
        username : username,
        email : email,
        password : hashedPassword,
    });

    return user;
};

const emailExistcheck = async (email) => {

    return await User.findOne({
        where : {email}
    });
};

const usernameExistcheck = async (username) => {

    return await User.findOne({
        where : {username}
    });
};

const saveRefreshtoken = async (refresh_token, id) => {

    return await User.update({
        refresh_token : refresh_token,
        status : "registered"
    },{
        where : {id}
    })
};

const getUserByEmail = async (email) => {
    
    return await User.findOne({
        where : {email}
    });
};

const getUserById = async (id) => {
    
    return await User.findOne({
        where : {id}
    });
};

const updateRefreshtoken = async (id, token) => {

    return await User.update(
        { refresh_token: token },
        {
            where: { id }
        }
    );

};

const getUserByIdAndToken = async (id, token) => {

    return await User.findOne({
        where: {
            [Op.and]: [
                { id },
                { refresh_token: token }
            ]
        }
    });

};

const removeRefreshtoken = async (refresh_token) => {

    return await User.update(
        { refresh_token : null},
        {
            where : { refresh_token }
        }
    );
};

const updateUserDetails = async (username, email, hashedpassword, invite_token) => {

    return await User.update(
        {
            username : username,
            email : email,
            password : hashedpassword
        },
        {
            where : { invite_token }
        }
    );
};



module.exports = { 
                   createUser,
                   emailExistcheck,
                   usernameExistcheck,
                   saveRefreshtoken,
                   getUserByEmail,
                   getUserById,
                   updateRefreshtoken,
                   removeRefreshtoken,
                   updateUserDetails,
                   getUserByIdAndToken,
                };