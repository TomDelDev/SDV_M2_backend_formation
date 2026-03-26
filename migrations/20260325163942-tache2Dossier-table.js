'use strict';
const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      await queryInterface.createTable('Tache2Dossier', {
        tache2Dossier_Id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        numero_Dossier: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'Dossier',
            key: 'numero_Dossier'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        tache_Id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'Tache',
            key: 'tache_Id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        debutDate: {
          type: Sequelize.DATE,
          allowNull: true
        },
        finDate: {
          type: Sequelize.DATE,
          allowNull: true
        },
        isValidated: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        document_Id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'Document',
            key: 'document_Id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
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
      
      // Ajouter un index unique composite pour éviter les doublons
      await queryInterface.addIndex('Tache2Dossier', ['numero_Dossier', 'tache_Id'], {
        unique: true,
        name: 'idx_unique_dossier_tache',
        transaction
      });
      
      await transaction.commit();
    } catch(err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down(queryInterface, Sequelize) {
      await queryInterface.dropTable('Tache2Dossier');
  }
};