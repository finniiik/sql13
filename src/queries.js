const { sequelize, Album, Song } = require('./models');

async function queries() {
  const albums = await Album.findAll({ order: [['id', 'ASC']] });
  const album = await Album.findByPk(albums[0]?.id ?? 1);
  const singles = await Song.findAll({ where: { isSingle: true } });
  const albumsWithSongs = await Album.findAll({
    include: [{ model: Song, as: 'songs' }],
    order: [['id', 'ASC']],
  });
  if (!album) throw new Error('Сначала выполните npm run seed');
  const createdSong = await Song.create({
    title: 'Тестовая песня',
    durationSec: 180,
    isSingle: false,
    albumId: album.id,
  });
  return {
    albums: albums.map((item) => item.toJSON()),
    album: album.toJSON(),
    singles: singles.map((item) => item.toJSON()),
    albumsWithSongs: albumsWithSongs.map((item) => item.toJSON()),
    createdSong: createdSong.toJSON(),
  };
}

if (require.main === module) {
  queries().then((result) => console.log(JSON.stringify(result, null, 2)))
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    }).finally(() => sequelize.close());
}

module.exports = queries;
