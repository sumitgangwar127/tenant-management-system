const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const Tenant = require('../tenant/tenant.model');

const Reminder = sequelize.define('Reminder', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  message: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('Rent', 'Agreement', 'Maintenance'), allowNull: false },
  scheduledDate: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM('Pending', 'Sent'), defaultValue: 'Pending' },
}, { timestamps: true });

// Associations
Tenant.hasMany(Reminder, { foreignKey: 'tenantId' });
Reminder.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = Reminder;
