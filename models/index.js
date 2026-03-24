const fs = require('fs')
const path = require('path')
const process = require('process')
const basename = path.basename(__filename)
const db = {}

const { Sequelize } = require('sequelize');
require('dotenv').config()

const db_username = process.env.DB_USERNAME || 'root';
const db_password = process.env.DB_PASSWORD || 'root';
const db_port = process.env.DB_PORT || 3306;
const db_host = process.env.DB_HOST || db;
const db_name = process.env.DB_NAME || assurmoidb;

const dbInstance = new Sequelize(`mariadb://${db_username}:${db_password}@${db_host}:${db_port}/${db_name}`, {
    dialectOptions : {
        ssl: {
            require: true
        }
    }    
})

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(dbInstance, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = {
    dbInstance,
    ...db
}