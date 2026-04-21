const { Model, DataTypes, Sequelize } = require('sequelize')


const Role = (dbInstance, DataTypes) => {
    class Role extends Model {
        static associate(models) {
            this.hasMany(models.User, {
                foreignKey: 'role_Type',
                as: 'User'
            });
        }

        clean() {
            return {
                role_Type: this.role_Type,
                nom: this.nom,
                description: this.description,
                type: this.type
            };
        }
    }
      Role.init(
            {
            role_Type: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            nom: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            description: {
                type: DataTypes.STRING,
                allowNull: false
            },
            type: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Role',
            tableName: 'Role',
            timestamps: true
        }
    )

    return Role;
}


module.exports = Role