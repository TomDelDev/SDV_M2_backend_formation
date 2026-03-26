'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      await queryInterface.createTable('Document', {
        document_Id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        nom: {
          type: Sequelize.STRING,
          allowNull: false
        },
        designation: {
          type: Sequelize.STRING,
          allowNull: false
        },
        isValidated: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false
        },
        numero_Dossier: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'Dossier',
            key: 'numero_Dossier'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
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
        tache2Dossier_Id: {
          type: Sequelize.INTEGER,
          allowNull: true
          // ✅ FK supprimée — Tache2Dossier référence Document, pas l'inverse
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
      await queryInterface.dropTable('Document');
  }
};