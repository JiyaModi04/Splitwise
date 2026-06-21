const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class employee_details extends Model{}

employee_details.init({
    
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },

    name : {
        type : DataTypes.STRING,
        allowNull : false,
        validate : {
            len : [3,100],
            notEmpty: true
        }
    },

    email : {
        type : DataTypes.STRING,
        allowNull : false,
        unique : true,
        validate : {
            isEmail : true,
            notEmpty : true,
            isLowercase : true,
        }
    },

    attributes : {
        type : DataTypes.JSONB,
        allowNull : true
    }


},{
    sequelize,
    modelName: "employee_details",
    tableName: "employee_details",
    timestamps: false
});

module.exports = employee_details ;