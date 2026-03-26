const { Model, DataTypes } = require('sequelize');

const Sinistre = (dbInstance, DataTypes) => {
    class Sinistre extends Model {
        static associate(models) {
            // ✅ On garde : c'est Sinistre qui "possède" un Dossier
            // La FK 'reference_Sinistre' est portée par la table Dossier
            this.hasOne(models.Dossier, {
                foreignKey: 'reference_Sinistre',
                as: 'Dossier'
            });

            this.belongsTo(models.Vehicule, {
                foreignKey: 'vehicule_Immatriculation',
                as: 'Vehicule'
            });
        }
    }

    Sinistre.init(
        {
            reference_Sinistre: {
                type: DataTypes.STRING,
                primaryKey: true,
                allowNull: false,
                unique: true
            },
            appelDateHeure: {
                type: DataTypes.DATE,
                allowNull: false
            },
            sinistreDateHeure: {
                type: DataTypes.DATE,
                allowNull: false
            },
            sinistreContexte: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            responsabEngage: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            },
            // ✅ Supprimé : doublon responsabEngage
            pourcentEngage: {
                type: DataTypes.ENUM('0', '50', '100'),
                allowNull: false
            },
            haveAttestationVehicule: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            haveCarteGrise: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            havePieceIdentiteConducteur: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            vehicule_Immatriculation: {  // ✅ Corrigé : I majuscule
                type: DataTypes.STRING,
                allowNull: false,
                references: {
                    model: 'Vehicule',
                    key: 'immatriculation'
                }
            }
            // ✅ Supprimé : numero_Dossier — Dossier porte la FK, pas Sinistre
        },
        {
            sequelize: dbInstance,
            modelName: 'Sinistre',
            tableName: 'Sinistre',
            timestamps: true
        }
    );

    return Sinistre;
};

module.exports = Sinistre;