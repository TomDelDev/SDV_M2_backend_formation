'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Role', [
      {
        nom: 'Administrateur',
        description: 'Ont accès à tout',
        type: 'ADMINISTRATEUR',
      },
      {
        nom: 'Gestionnaire',
        description: 'Superviseur global des sinistres et de leur prise en charge',
        type: 'GESTIONNAIRE',
      },
      {
        nom: 'Chargés de suivi',
        description: 'Suivi des dossiers',
        type: 'CHARGES_DE_SUIVI',
      },
      {
        nom: 'Chargés de clientèle',
        description: 'Constitution du sinistre et enclenchement du dossier',
        type: 'CHARGES_DE_CLIENTELE',
      },
      {
        nom: 'Client',
        description: 'Déclare et regarde ses sinistres',
        type: 'CLIENT',
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.bulkDelete('Role', [{ type: 'ADMINISTRATEUR'},{ type: 'GESTIONNAIRE'},{ type: 'CHARGES_DE_SUIVI'},{ type: 'CHARGES_DE_CLIENTELE'},{ type: 'CLIENT'}]);
  }
};
