require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.COSMOS_MONGO_CONNECTION_STRING;
const client = new MongoClient(uri);

let collection;

async function connect() {
  if (collection) return { database: client.db('MCSystem'), collection };
  await client.connect();
  console.log('Connected to Azure Cosmos DB for MongoDB');
  const database = client.db('MCSystem');
  collection = database.collection('Attempts');
  return { database, collection };
}

module.exports = { connect, client };