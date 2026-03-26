'use strict';
const bcrypt = require('bcrypt')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const hashedpassword = await bcrypt.hash('unMotDePasse', 10)
    await queryInterface.bulkInsert('User', [
      {
        username: 'un user',
        password: hashedpassword,
        role_id: 1
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('User', { username: 'un user'})
  }
};
