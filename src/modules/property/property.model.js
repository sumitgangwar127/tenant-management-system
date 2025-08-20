const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const User = require('../auth/auth.model');

const Property = sequelize.define('Property', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING, allowNull: false },
  rentAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
}, { timestamps: true });

// Associations
User.hasMany(Property, { foreignKey: 'userId' });
Property.belongsTo(User, { foreignKey: 'userId' });

module.exports = Property;
