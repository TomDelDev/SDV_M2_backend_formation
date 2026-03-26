const { Model, DataTypes } = require('sequelize');

const Tache2Dossier = (sequelize, DataTypes) => {
    class Tache2Dossier extends Model {
        static associate(models) {
            this.belongsTo(models.Dossier, {
                foreignKey: 'numero_Dossier',
                as: 'Dossier'
            });
            this.belongsTo(models.Tache, {
                foreignKey: 'tache_Id',
                as: 'Tache'
            });
            // ✅ Ajouté : association manquante vers Document
            this.belongsTo(models.Document, {
                foreignKey: 'document_Id',
                as: 'Document'
            });
        }
    }
    
    Tache2Dossier.init(
        {
            tache2Dossier_Id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            numero_Dossier: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'Dossier',
                    key: 'numero_Dossier'
                }
            },
            tache_Id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'Tache',
                    key: 'tache_Id'
                }
            },
            debutDate: {
                type: DataTypes.DATE,
                allowNull: true
            },
            finDate: {
                type: DataTypes.DATE,
                allowNull: true
            },
            isValidated: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            document_Id: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'Document',
                    key: 'document_Id'
                }
            }
        },
        {
            sequelize: sequelize,
            modelName: 'Tache2Dossier',
            tableName: 'Tache2Dossier',
            timestamps: true,
            indexes: [
                {
                    unique: true,
                    fields: ['numero_Dossier', 'tache_Id'] // ✅ Corrigé : tache_Id (casse cohérente)
                }
            ]
        }
    );

    return Tache2Dossier;
};

module.exports = Tache2Dossier;