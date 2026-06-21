const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user.model");
const Group = require("./group.model");
const SplitExpense = require("./split-expense.model");

class Expense extends Model {

    static associate(User){
        Expense.hasMany(User, {
            foreignKey: "expense_paidby"
        });
    };

    static associate(User){
        Expense.hasMany(User, {
            foreignKey: "expense_addedby"
        });
    };

    static associate(Group){
        Expense.belongsTo(Group, {
            foreignKey: "expenseOf_group"
        });
    };

    static associate(SplitExpense){
        Expense.hasMany(SplitExpense, {
            foreignKey : "expense_id",
            onDelete : "CASCADE"
        });
    }

}

Expense.init({

    expense_id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true,
    },

    expense_desc : {
        type : DataTypes.STRING,
        allowNull : false
    },

    expense_amount : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    expense_paidBy : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    expense_addedBy : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    expenseOf_group : {
        type : DataTypes.INTEGER,
        allowNull : false
    },
},{
    sequelize,
    modelName: "Expense",
    tableName: "expensedetails",
    timestamps: false
});

module.exports = Expense;

