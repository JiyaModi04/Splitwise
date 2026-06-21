'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.createTable('userdetails',{

      id : {
        type : Sequelize.INTEGER,
        primaryKey : true,
        autoIncrement : true
      },

      username : {
        type : Sequelize.STRING,
        allowNull : false
      },

      email : {
        type : Sequelize.STRING,
        allowNull : false,
        unique : true, 
      },

      password : {
        type : Sequelize.STRING,
        allowNull: true,
      },

      status : {
        type : Sequelize.STRING,
        defaultValue : "pending"
      },

      refresh_token : {
        type: Sequelize.STRING,
        allowNull: true
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('userdetails');
  }
};
