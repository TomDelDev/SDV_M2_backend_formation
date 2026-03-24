'use strict';

const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('User', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      username: {
          type: Sequelize.STRING,
          allowNull: false
      },
      password: {
          type: Sequelize.STRING,
          allowNull: false
      },
      firstname: {
          type: Sequelize.STRING,
          allowNull: true
      },
      lastname: {
          type: Sequelize.STRING,
          allowNull: true
      },
      email: {
          type: Sequelize.STRING,
          allowNull: true
      },
      //person_id: {
      //  type: Sequelize.INTEGER,
      //  allowNull: false,
      //  reference: {
      //    model: 'Person',
      //    key: 'id'
      //  }
      //}

    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('User')
  }
};
