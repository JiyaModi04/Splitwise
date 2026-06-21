const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");
const User = require('./user.model');
const GroupUsers = require('./group-users.model');
const Expense = require('./expense.model');
const SplitExpense = require("./split-expense.model");

class Group extends Model {

    static associate(User){
        Group.belongsTo(User, {
            foreignKey: "group_created_by"
        });
    };

    static associate(GroupUsers){
        Group.hasMany(GroupUsers, {
            foreignKey: "group_id",
            onDelete : "CASCADE"
        });
    };

    static associate(Expense){
        Group.hasMany(Expense, {
            foreignKey: "expenseOf_group",
            onDelete : "CASCADE"
        });
    };

    static associate(SplitExpense){
        Group.hasMany(SplitExpense, {
            foreignKey : "group_id",
            onDelete : "CASCADE"
        });
    };

}

Group.init({

    group_id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },

    group_name : {
        type : DataTypes.STRING,
        allowNull : false,
        validate : {
            len : [3,100],
            notEmpty : true
        }
    },

    group_type : {
        type : DataTypes.STRING,
        allowNull : false,
        validate : {
            len : [3,100],
            notEmpty : true
        }
    },

    group_created_by : {
        type : DataTypes.INTEGER,
        allowNull : false
    },

    group_created_at : {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },

    joingroup_link : {
        type : DataTypes.STRING,
        allowNull : true,
    },
},{
    sequelize,
    modelName: "Group",
    tableName: "groupdetails",
    timestamps: false
}
);

module.exports = Group;