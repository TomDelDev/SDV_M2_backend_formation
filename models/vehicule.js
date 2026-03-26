const { Model, DataTypes, Sequelize } = require('sequelize')


const Vehicule = (dbInstance, DataTypes) => {

    class Vehicule extends Model {
        static associate(models) {
            this.hasMany(models.Sinistre);
        }
    }
      Vehicule.init(
            {
            immatriculation: {
                type: DataTypes.STRING,
                primaryKey: true,
                allowNull: false,
                unique: true
            },
            nomConducteur: {
                type: DataTypes.STRING,
                allowNull: false
            },
            conducteurAssure: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Vehicule',
            tableName: 'Vehicule',
            timestamps: true
        }
    )

    return Vehicule;
}


module.exports = Vehicule