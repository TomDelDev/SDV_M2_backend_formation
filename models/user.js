const { Model, DataTypes } = require('sequelize');

const User = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            // Un utilisateur appartient à un rôle
            this.belongsTo(models.Role, {
                foreignKey: 'role_Type',  // Correction: snake_case
                as: 'Role'              // Correction: minuscule
            });
        }
        clean() {
            const { password, token, ...cleandUser} = this.dataValues;
            return cleandUser;
        }
    }
    
    User.init(
        {
            user_Id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            username: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            email: {
                type: DataTypes.STRING,
                allowNull: true,
                unique: true
            },
            token: {
                type: DataTypes.TEXT,
                allowNull: true
            },
            role_Type: { 
                type: DataTypes.STRING,
                allowNull: false,
                references: {
                    model: 'Role',
                    key: 'type'
                }
            }
        },
        {
            sequelize: sequelize,
            modelName: 'User',
            tableName: 'User',
            timestamps: true
        }
    );

    return User;
};

module.exports = User;