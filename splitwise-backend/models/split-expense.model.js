const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");
const Group = require("./group.model");
const GroupUsers = require("./group-users.model");
const Expense = require("./expense.model");

class SplitExpense extends Model{

    static associate(User){
        SplitExpense.belongsTo(User, {
            foreignKey: "user_id"
        });
    };

    static associate(group){
        SplitExpense.belongsTo(group , {
            foreignKey : "group_id"
        });
    };

    static associate(Expense){
        SplitExpense.belongsTo(Expense , {
            foreignKey : "expense_id"
        });
    };

}

SplitExpense.init({
    
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },

    user_id : {
        type : DataTypes.INTEGER,
        allowNull : false,
    },

    group_id : {
        type : DataTypes.INTEGER,
        allowNull : false,
    },

    expense_id : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    split_amount : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    pay_to : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    payment_status : {
        type :DataTypes.STRING,
        allowNull : false,
        defaultValue : "pending"
    },

    paid_at : {
        type: DataTypes.DATE,
        allowNull : true
    },

},{
    sequelize,
    modelName: "SpiltExpense",
    tableName: "SplitExpense",
    timestamps: false
});

module.exports = SplitExpense ;