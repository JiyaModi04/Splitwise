const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");
const Group = require("./group.model");
const GroupUsers = require("./group-users.model");
const Expense = require("./expense.model");
const SplitExpense = require("./split-expense.model");

class User extends Model {

    static associate(Group){
        User.hasMany(Group, {
            foreignKey: "group_created_by"
        });
    };

    static associate(GroupUsers){
        User.hasMany(GroupUsers, {
            foreignKey: "user_id"
        });
    };

    static associate(Expense){
        User.hasMany(Expense, {
            foreignKey: "expense_paidBy"
        });
    };

    static associate(Expense){
        User.hasMany(Expense, {
            foreignKey: "expense_addedBy"
        });
    };

    static associate (SplitExpense){
        User.hasMany(SplitExpense,{
            foreignKey : "user_id"
        });
    };

}

User.init({

    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },

    username : {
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

    password : {
        type : DataTypes.STRING,
        allowNull: true,
        validate : {
            len : [8,100],
        }
    },

    status : {
        type : DataTypes.STRING,
        defaultValue : "pending"
    },

    refresh_token: {
        type: DataTypes.STRING,
        allowNull: true
    }

}, {
    sequelize,
    modelName: "User",
    tableName: "userdetails",
    timestamps: false
});


module.exports = User;