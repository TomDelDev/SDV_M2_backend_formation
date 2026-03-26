const { Model, DataTypes, Sequelize } = require('sequelize')


const Dossier = (dbInstance, DataTypes) => {

    class Dossier extends Model {
        static associate(models) {
            this.belongsTo(models.Sinistre, {
                foreignKey: 'reference_Sinistre',  // Correction: nom standard
                as: 'Sinistre'
            });
            
            // Un dossier peut avoir plusieurs documents
            this.hasMany(models.Document, {
                foreignKey: 'numero_Dossier',  // Correction: spécifier la foreignKey
                as: 'Document'
            });

            this.belongsToMany(models.Tache, {
                through: models.Tache2Dossier,
                foreignKey: 'numero_Dossier',
                otherKey: 'tache_Id',
                as: 'Tache'
            });
        }
    }
      Dossier.init(
            {
            numero_Dossier: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false,
                unique: true
            },
            tacheActuel: {
                type: DataTypes.STRING,
                allowNull: false
            },
            diagnostique: {
                type: DataTypes.ENUM('véhicule réparable','véhicule non réparable'),
                allowNull: true
            },
            dossierClo: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            factureReglee: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            reference_Sinistre: {
                type: DataTypes.STRING,
                allowNull: false,
                references: {
                    model: 'Sinistre',
                    key: 'reference_Sinistre'
                }
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Dossier',
            tableName: 'Dossier',
            timestamps: true
        }
    )

    return Dossier;
}

module.exports = Dossier