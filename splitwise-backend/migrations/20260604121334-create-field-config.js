'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('field_config',{

      id : {
        type : Sequelize.INTEGER,
        primaryKey : true,
        autoIncrement : true,
      },

      model_name : {
        type : Sequelize.STRING(50),
        allowNull : false
      },

      field_name : {
        type : Sequelize.STRING(50),
        allowNull : false
      },

      label : {
        type : Sequelize.STRING(100),
        allowNull : false
      },

      field_type : {
        type : Sequelize.STRING(50),
        allowNull : false
      },

      options : {
        type : Sequelize.JSONB,
        allowNull : true
      },

      data_type : {
        type : Sequelize.STRING(20),
        allowNull : false
      },

      required : {
        type : Sequelize.BOOLEAN,
        allowNull : false
      },

      unique_field : {
        type : Sequelize.BOOLEAN,
        allowNull : true
      },

      min_value : {
        type : Sequelize.INTEGER,
        allowNull : true
      },

      max_value : {
        type : Sequelize.INTEGER,
        allowNull : true
      },

      format : {
        type : Sequelize.STRING(50),
        allowNull : true
      },

      pattern : {
        type : Sequelize.STRING(255),
        allowNull : true
      },

      created_at : {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },

      updated_at : {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
     });
  },

  async down (queryInterface, Sequelize) {
   await queryInterface.dropTable('field_config');
  }
};
