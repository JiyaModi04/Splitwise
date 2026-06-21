'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.createTable('expensedetails',{

        expense_id : {
              type : Sequelize.INTEGER,
              primaryKey : true,
              autoIncrement : true,
          },
      
          expense_desc : {
              type : Sequelize.STRING,
              allowNull : false
          },
      
          expense_amount : {
              type : Sequelize.INTEGER,
              allowNull : false
          },

          expense_paidBy : {
              type : Sequelize.INTEGER,
              allowNull : false,
              references : {
                model : 'userdetails',
                key : 'id'
              }
          },
          
          expense_addedBy : {
                type : Sequelize.INTEGER,
                allowNull : false,
                references : {
                  model : 'userdetails',
                  key : 'id'
              }
          },

          expenseOf_group : {
                type : Sequelize.INTEGER,
                allowNull : false,
                references : {
                  model : 'groupdetails',
                  key : 'group_id'
                },
                onDelete : 'CASCADE'
          }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('expensedetails');
  }
};
