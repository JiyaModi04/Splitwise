const Joi = require("joi");

function validateCredentials({username, email, password}){

    const credentialsSchema = Joi.object({
        username :  Joi.string().min(3).required(),
        email : Joi.string().email().required(),
        password : Joi.string().min(8).max(10).pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).*$/).required(),
    });

    const credentialsData = { username, email, password} ;

    const { error, value } = credentialsSchema.validate(credentialsData);

    if(error) {
        return error.details[0].message;
    }

    return null;

};


function validateEmailAndPassword({email, password}){

    const Schema = Joi.object({
        email : Joi.string().email().required(),
        password : Joi.string().min(8).max(10).pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).*$/).required(),
    });

    const Data = { email, password};

    const { error, value } = Schema.validate(Data);

    if(error) {
        return error.details[0].message;
    }

    return null;

};

function validateEmail({email}){

    const Schema = Joi.object({
        email : Joi.string().email().required(),
    });

    const Data = { email };

    const { error, value } = Schema.validate(Data);

    if(error) {
        return error.details[0].message;
    }

    return null;

};




module.exports = { validateCredentials, validateEmailAndPassword, validateEmail } ;