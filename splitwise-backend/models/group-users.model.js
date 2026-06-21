const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");
const Group = require("./group.model");
const User = require("./user.model");

class GroupUsers extends Model {

    static associate(Group){
        GroupUsers.belongsTo(Group, {
            foreignKey: "group_id"
        });
    }

    static associate(User){
        GroupUsers.belongsTo(User, {
            foreignKey: "user_id"
        });
    }

}

GroupUsers.init({

    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true,
    },

    group_id : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    user_id : {
        type : DataTypes.INTEGER,
        allowNull : false
    }
},{
    sequelize,
    modelName: "GroupUsers",
    tableName: "groupUserdetails",
    timestamps: false

});

module.exports = GroupUsers ;