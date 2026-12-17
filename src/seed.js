const { sequelize, Album, Song } = require('./models');

async function seed() {
  await sequelize.sync();
  await sequelize.transaction(async (transaction) => {
    await Song.destroy({ where: {}, transaction });
    await Album.destroy({ where: {}, transaction });
    const albums = await Album.bulkCreate([
      { title: 'Корми демонов по расписанию', year: 2017 },
      { title: 'Питер, чай, не Франция', year: 2019 },
      { title: 'Тестовый альбом', year: 2024 },
    ], { transaction });
    await Song.bulkCreate([
      { title: 'Легенда о Богине Гроз', durationSec: 214, albumId: albums[0].id },
      { title: 'Альтушка для скуфа', durationSec: 165, isSingle: true, albumId: albums[0].id },
      { title: 'Ты такая дурная', durationSec: 190, albumId: albums[1].id },
      { title: 'Если бы', durationSec: 201, albumId: albums[1].id },
    ], { transaction });
  });
}

if (require.main === module) {
  seed().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  }).finally(() => sequelize.close());
}

module.exports = seed;
