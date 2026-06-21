const sequelize = require('../config/db');
const { Op } = require("sequelize");
const field_config = require("../models/field_config.model");


const createFieldConfig = async (data) => {

    const{
        model_name,
        field_name,
        label,
        data_type,
        required,
        unique,
        minvalue,
        maxvalue,
        format,
        pattern
    } = data ;

    const field = await field_config.create(data) ;
    return field;
};

const getFieldConfig = async (model_name) => {

    return await field_config.findAll({
        where : {model_name}
    });
};

const checkConfigExist = async (model_name, field_name) => {

    return await field_config.findOne({
        where : {
            [Op.and] : [
                { model_name },
                { field_name }
            ]
        }
    });
};

module.exports = { createFieldConfig, getFieldConfig, checkConfigExist }



