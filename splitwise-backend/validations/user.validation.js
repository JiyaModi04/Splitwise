const Joi = require("joi");

function validateGroupCredentials( group_name, group_type ){

    const groupSchema = Joi.object({
        group_name :  Joi.string().min(3).required(),
        group_type :  Joi.string().min(3).required(),
    });

    const groupData = { group_name, group_type } ;

    const { error, value } = groupSchema.validate(groupData);

    if(error) {
        return error.details[0].message;
    }

    return null;

};

function validateUserCredentials( name, email ){

    const userCredentials = Joi.object({
        name : Joi.string().min(3).required(),
        email : Joi.string().email().required(),
    });

    const userData = { name, email } ;

    const { error, value } = userCredentials.validate(userData);

    if(error) {
        return error.details[0].message;
    }

    return null;

};

module.exports = { validateGroupCredentials, validateUserCredentials };
