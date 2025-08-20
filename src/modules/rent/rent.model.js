const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const Tenant = require('../tenant/tenant.model');

const Rent = sequelize.define('Rent', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  status: { type: DataTypes.ENUM('Paid', 'Pending'), defaultValue: 'Pending' },
  paidDate: { type: DataTypes.DATEONLY, allowNull: true },
}, { timestamps: true });

// Associations
Tenant.hasMany(Rent, { foreignKey: 'tenantId' });
Rent.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = Rent;
