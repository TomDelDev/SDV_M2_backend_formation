const { Model, DataTypes } = require('sequelize');

const Historisation = (sequelize, DataTypes) => {
    class Historisation extends Model {
        static associate(models) {
            // Une historisation appartient à un utilisateur
            this.belongsTo(models.User, {
                foreignKey: 'user_Id',
                as: 'User'
            });
        }
    }
    
    Historisation.init(
        {
            historisation_Id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            user_Id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'User',
                    key: 'user_Id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            action: {
                type: DataTypes.ENUM(
                    'CREATE',
                    'READ',
                    'UPDATE',
                    'DELETE',
                    'LOGIN',
                    'LOGOUT',
                    'EXPORT',
                    'IMPORT'
                ),
                allowNull: false,
                comment: 'Type d\'action effectuée'
            },
            entityType: {
                type: DataTypes.STRING,
                allowNull: true,
                comment: 'Type d\'entité concernée (Sinistre, Dossier, Document, etc.)'
            },
            entityId: {
                type: DataTypes.INTEGER,
                allowNull: true,
                comment: 'ID de l\'entité concernée'
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: true,
                comment: 'Description détaillée de l\'action'
            },
            anciennesValeurs: {
                type: DataTypes.JSON,
                allowNull: true,
                comment: 'Anciennes valeurs avant modification (format JSON)'
            },
            nouvellesValeurs: {
                type: DataTypes.JSON,
                allowNull: true,
                comment: 'Nouvelles valeurs après modification (format JSON)'
            },
            ipAddress: {
                type: DataTypes.STRING(45),
                allowNull: true,
                comment: 'Adresse IP de l\'utilisateur'
            },
            userAgent: {
                type: DataTypes.TEXT,
                allowNull: true,
                comment: 'Navigateur/OS de l\'utilisateur'
            },
            status: {
                type: DataTypes.ENUM('SUCCESS', 'FAILED', 'PENDING'),
                defaultValue: 'SUCCESS',
                allowNull: false
            },
            errorMessage: {
                type: DataTypes.TEXT,
                allowNull: true,
                comment: 'Message d\'erreur si l\'action a échoué'
            },
            duration: {
                type: DataTypes.INTEGER,
                allowNull: true,
                comment: 'Durée de l\'action en millisecondes'
            }
        },
        {
            sequelize: sequelize,
            modelName: 'Historisation',
            tableName: 'Historisation',  // Convention: minuscules et pluriel
            timestamps: true,  // Ajoute createdAt et updatedAt
        }
    );

    return Historisation;
};

module.exports = Historisation;