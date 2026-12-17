const { sequelize } = require('./models');
const seed = require('./seed');
const queries = require('./queries');

async function main() {
  try {
    await seed();
    console.log(JSON.stringify(await queries(), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

main();
