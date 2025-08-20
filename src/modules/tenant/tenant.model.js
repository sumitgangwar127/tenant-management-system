const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const Property = require('../property/property.model');

const Tenant = sequelize.define('Tenant', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  rentDueDate: { type: DataTypes.DATEONLY, allowNull: false },
  securityDeposit: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
}, { timestamps: true });

// Associations
Property.hasMany(Tenant, { foreignKey: 'propertyId' });
Tenant.belongsTo(Property, { foreignKey: 'propertyId' });

module.exports = Tenant;
