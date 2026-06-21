'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('employee_details',{

      id : {
          type : Sequelize.INTEGER,
          primaryKey : true,
          autoIncrement : true
        },

      name : {
          type : Sequelize.STRING,
          allowNull : false
      },

      email : {
          type : Sequelize.STRING,
          allowNull : false,
          unique : true, 
      },

      attributes : {
          type : Sequelize.JSONB,
          allowNull : true
      },

    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('employee_details');
  }
};
