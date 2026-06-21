'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('SplitExpense',{

        id : {
          type : Sequelize.INTEGER,
          primaryKey : true,
          autoIncrement : true
        },

        user_id : {
          type : Sequelize.INTEGER,
          allowNull : false,
          references : {
            model : "userdetails",
            key : 'id'
          }
        },

        group_id : {
          type : Sequelize.INTEGER,
          allowNull : false,
          references : {
            model : "groupdetails",
            key : "group_id"
          },
          onDelete : 'CASCADE'
        },

        expense_id : {
          type : Sequelize.INTEGER,
          allowNull : false,
          references : {
            model : "expensedetails",
            key : "expense_id"
          },
          onDelete : 'CASCADE'
        },

        split_amount : {
          type : Sequelize.INTEGER,
          allowNull : false
        },

        pay_to : {
          type : Sequelize.INTEGER,
          allowNull : false
        },

        payment_status : {
          type : Sequelize.STRING,
          allowNull : false,
          defaultValue : "pending"
        },

        paid_at : {
          type: Sequelize.DATE,
          allowNull : true
        },
    }

    );
  },

  async down (queryInterface, Sequelize) {
   await queryInterface.dropTable('SplitExpemse');
  }
};
