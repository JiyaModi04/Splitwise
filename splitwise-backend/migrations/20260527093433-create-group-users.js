'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.createTable('groupUserdetails',{

      id : {
        type : Sequelize.INTEGER,
        primaryKey : true,
        autoIncrement : true
      },

      group_id : {
        type : Sequelize.INTEGER,
        allowNull : false,
        references : {
          model : 'groupdetails',
          key : 'group_id'
        },
        onDelete : 'CASCADE'
      },

      user_id : {
        type : Sequelize.INTEGER,
        allowNull : false,
        references : {
          model : 'userdetails',
          key : 'id'
        }
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('groupUserdetails');
  }
};
