'use strict';
const bcrypt = require('bcrypt')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const hashedpassword = await bcrypt.hash('Admin123', 10)
    await queryInterface.bulkInsert('User', [
      {
        username: 'Admin',
        password: hashedpassword,
        role_Type: 'ADMINISTRATEUR'
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('User', { username: 'Admin'})
  }
};
