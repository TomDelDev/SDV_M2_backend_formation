const { Model, DataTypes } = require('sequelize');

const Document = (dbInstance, DataTypes) => {

    class Document extends Model {
        static associate(models) {
            // Document appartient à un Sinistre
            this.belongsTo(models.Sinistre, {
                foreignKey: 'reference_Sinistre',
                as: 'Sinistre'
            });

            // Document appartient à un Dossier
            this.belongsTo(models.Dossier, {
                foreignKey: 'numero_Dossier',
                as: 'Dossier'
            });

            // ✅ Corrigé : Document peut être lié à plusieurs Tache2Dossier
            // C'est Tache2Dossier qui porte la FK document_Id
            this.hasMany(models.Tache2Dossier, {
                foreignKey: 'document_Id',
                as: 'Tache2Dossiers'
            });
        }
    }

    Document.init(
        {
            document_Id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            nom: {
                type: DataTypes.STRING,
                allowNull: false
            },
            designation: {
                type: DataTypes.STRING,
                allowNull: false
            },
            isValidated: {
                type: DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: false
            },
            numero_Dossier: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'Dossier',
                    key: 'numero_Dossier'
                }
            },
            reference_Sinistre: {
                type: DataTypes.STRING,
                allowNull: false,
                references: {
                    model: 'Sinistre',
                    key: 'reference_Sinistre'
                }
            }
            // ✅ Supprimé : tache2Dossier_Id — c'est Tache2Dossier qui référence Document
        },
        {
            sequelize: dbInstance,
            modelName: 'Document',
            tableName: 'Document',
            timestamps: true
        }
    );

    return Document;
};

module.exports = Document;