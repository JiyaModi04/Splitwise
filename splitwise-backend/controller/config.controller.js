const { createFieldConfig, getFieldConfig, checkConfigExist } = require("../services/config.service");


const addFieldConfig = async ( req, res ) => {

    try {

        const data = req.body;

        const configFieldExist = await checkConfigExist(data.model_name, data.field_name);

        if(configFieldExist){
            return res.status(409).json({
                message : "Field Config Exist"
            });
        }

        const fieldConfig = await createFieldConfig(data);

        return res.status(200).json({
            message : "Field Config Added"
        });
    }
    catch(err){

        console.log(err);

        return res.status(500).json({
            message : err.message
        });

    }

};

const getConfig = async( req, res ) => {

    try{

        const model_name = req.params.model_name;

        const configs = await getFieldConfig(model_name);

        return res.status(200).json({
            message : "Field Config Fetched",
            result : configs
        });


    }catch(err){

        console.log(err);

        return res.status(500).json({
            message : err.message
        });

    }
}

module.exports = { addFieldConfig, getConfig };