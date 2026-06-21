const { getFieldConfig } = require("../services/config.service");

function configFieldValidate(configs, attributes){

        const allowedFields = configs.map(field => field.field_name);

        for(const key in attributes){

            if(!allowedFields.includes(key)){

                return {
                    message: `${key} does not exist within model`
                };
            }
        }

        for(const field of configs){

            const value = attributes[field.field_name];

            if( field.required && ( value === undefined || value === null || value === "" )){

                return({
                    message: `${field.label} is required`
                });
            }

            if( value === undefined || value === null ){
                continue;
            }

            if(field.data_type === "string"){

                if(typeof value !== "string"){

                    return({

                    message: `${field.label} must be string`
                });
                }
            }

            if( field.min_value && value.length < field.min_value ){

                return({

                    message: `${field.label} minimum length is ${field.min_value}`
                });
            }

            if( field.max_value && value.length > field.max_value ){

                return({

                    message: `${field.label} maximum length is ${field.max_value}`
                });
            }

            if(field.data_type === "number"){

                if(isNaN(value)){

                    return({

                        message: `${field.label} must be number`
                    });
                }
            }

            if(field.data_type === "boolean"){

                if(typeof value !== "boolean"){

                    return({

                        message: `${field.label} must be boolean`
                    });
                }
            }
        }
}

module.exports = { configFieldValidate }