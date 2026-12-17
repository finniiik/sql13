const assert = require('node:assert/strict');
const { sequelize, Album, Song } = require('../src/models');
const seed = require('../src/seed');
const queries = require('../src/queries');

async function test() {
  try {
    await seed();
    assert.equal(await Album.count(), 3);
    assert.equal(await Song.count(), 4);
    const tables = await sequelize.getQueryInterface().showAllTables();
    assert.ok(tables.includes('albums'));
    assert.ok(tables.includes('songs'));
    const result = await queries();
    assert.equal(result.albums.length, 3);
    assert.equal(result.album.id, result.albums[0].id);
    assert.equal(result.singles.length, 1);
    assert.ok(result.singles.every((song) => song.isSingle));
    assert.equal(result.albumsWithSongs.length, 3);
    assert.equal(result.albumsWithSongs.flatMap((album) => album.songs).length, 4);
    assert.equal(result.albumsWithSongs[0].songs.length, 2);
    assert.ok(result.albumsWithSongs.every((album) => album.songs.every((song) => song.albumId === album.id)));
    assert.equal(await Song.count(), 5);
    assert.ok(await Song.findByPk(result.createdSong.id));
    assert.equal(result.createdSong.albumId, result.album.id);
    await assert.rejects(Song.create({ title: 'Без альбома', durationSec: 180 }));
    await assert.rejects(Song.create({ title: 'Неверная связь', durationSec: 180, albumId: 999999 }));
    await seed();
    assert.equal(await Album.count(), 3);
    assert.equal(await Song.count(), 4);
    console.log('OK');
  } finally {
    await sequelize.close();
  }
}

test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
