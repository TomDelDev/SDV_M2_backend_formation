const { Model, DataTypes, Sequelize } = require('sequelize')


const Tache = (dbInstance, DataTypes) => {

    class Tache extends Model {
        static associate(models) {
            this.belongsToMany(models.Dossier, {
                through: models.Tache2Dossier,
                foreignKey: 'tache_Id',
                otherKey: 'numero_Dossier',
                as: 'Dossier'
            });
        }
    }
      Tache.init(
            {
            tache_Id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            designation: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Tache',
            tableName: 'Tache',
            timestamps: true
        }
    )

    return Tache;
}


module.exports = Tache