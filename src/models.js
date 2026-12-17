const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Album = sequelize.define('Album', {
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  year: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 2000, max: 2100 } },
}, { tableName: 'albums' });

const Song = sequelize.define('Song', {
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  durationSec: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  isSingle: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, { tableName: 'songs' });

const foreignKey = { name: 'albumId', allowNull: false };
Album.hasMany(Song, { foreignKey, as: 'songs', onDelete: 'CASCADE' });
Song.belongsTo(Album, { foreignKey, as: 'album' });

module.exports = { sequelize, Album, Song };
