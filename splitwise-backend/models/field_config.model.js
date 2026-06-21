const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class field_config extends Model{}

field_config.init({

    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true,
    },

    model_name : {
        type : DataTypes.STRING(50),
        allowNull : false
    },

    field_name : {
        type : DataTypes.STRING(50),
        allowNull : false
    },

    label : {
        type : DataTypes.STRING(100),
        allowNull : false
    },

    field_type : {
        type : DataTypes.STRING(50),
        allowNull : false
    },

    options : {
        type : DataTypes.JSONB,
        allowNull : true
    },

    data_type : {
        type : DataTypes.STRING(20),
        allowNull : false
    },

    required : {
        type : DataTypes.BOOLEAN,
        allowNull : false
    },

    unique_field : {
        type : DataTypes.BOOLEAN,
        allowNull : true
    },

    min_value : {
        type : DataTypes.INTEGER,
        allowNull : true
    },

    max_value : {
        type : DataTypes.INTEGER,
        allowNull : true
    },

    format : {
        type : DataTypes.STRING(50),
        allowNull : true
    },

    pattern : {
        type : DataTypes.STRING(255),
        allowNull : true
    },

    created_at : {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },

    updated_at : {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
},{
    sequelize,
    modelName: "field_config",
    tableName: "field_config",
    timestamps: false
});

module.exports = field_config;