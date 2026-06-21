const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class friend_info extends Model{}

friend_info.init({
    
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
    modelName: "friend_info",
    tableName: "friend_info",
    timestamps: false
});

module.exports = friend_info ;