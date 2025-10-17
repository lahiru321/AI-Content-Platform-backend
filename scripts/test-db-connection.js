const { connect, disconnect, mongoose } = require('../src/db/mongoose');

(async function () {
  try {
    await connect();
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map((c) => c.name));
  } catch (err) {
    console.error('DB connection test failed:', err);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
})();
