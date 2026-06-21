'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.createTable('groupdetails',{

      group_id : {
        type : Sequelize.INTEGER,
        primaryKey : true,
        autoIncrement : true,
      },

      group_name : {
        type : Sequelize.STRING,
        allowNull : false,
      },

      group_type : {
        type : Sequelize.STRING,
        allowNull : false
      },

      group_created_by : {
        type : Sequelize.INTEGER,
        allowNull : false,
        references : {
          model : 'userdetails',
          key : 'id'
        }
      },

      group_created_at : {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },

      joingroup_link : {
        type : Sequelize.STRING,
        allowNull : true,
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('groupdetails');
  }
};
