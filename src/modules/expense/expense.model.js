const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const Property = require('../property/property.model');

const Expense = sequelize.define('Expense', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  category: { type: DataTypes.ENUM('Repair', 'Utility', 'Tax', 'Loan', 'Other'), allowNull: false },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  notes: { type: DataTypes.STRING },
}, { timestamps: true });

// Associations
Property.hasMany(Expense, { foreignKey: 'propertyId' });
Expense.belongsTo(Property, { foreignKey: 'propertyId' });

module.exports = Expense;
