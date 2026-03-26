'use strict';
const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      await queryInterface.createTable('Dossier', {
        numero_Dossier: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          allowNull: false,
          unique: true
        },
        tacheActuel: {
          type: Sequelize.STRING,
          allowNull: false
        },
        diagnostique: {
          type: Sequelize.ENUM('véhicule réparable', 'véhicule non réparable'),
          allowNull: true
        },
        dossierClo: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        factureReglee: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        reference_Sinistre: {
          type: Sequelize.STRING,
          allowNull: false,
          references: {
            model: 'Sinistre',
            key: 'reference_Sinistre'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });
      
      await transaction.commit();
    } catch(err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down(queryInterface, Sequelize) {
      await queryInterface.dropTable('Dossier');
  }
};