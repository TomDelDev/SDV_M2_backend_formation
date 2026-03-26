'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      await queryInterface.createTable('Sinistre', {
        reference_Sinistre: {
          type: Sequelize.STRING,
          primaryKey: true,
          allowNull: false,
          unique: true
        },
        appelDateHeure: {
          type: Sequelize.DATE,
          allowNull: false
        },
        sinistreDateHeure: {
          type: Sequelize.DATE,
          allowNull: false
        },
        sinistreContexte: {
          type: Sequelize.TEXT,
          allowNull: false
        },
        responsabEngage: {
          type: Sequelize.BOOLEAN,
          allowNull: false
        },
        pourcentEngage: {
          type: Sequelize.ENUM('0', '50', '100'),
          allowNull: false
        },
        haveAttestationVehicule: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        haveCarteGrise: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        havePieceIdentiteConducteur: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        vehicule_Immatriculation: {
          type: Sequelize.STRING,
          allowNull: false,
          references: {
            model: 'Vehicule',
            key: 'immatriculation'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        // ✅ Supprimé : numero_Dossier — c'est Dossier qui référence Sinistre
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
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down(queryInterface, Sequelize) {
      await queryInterface.dropTable('Sinistre');
  }
};