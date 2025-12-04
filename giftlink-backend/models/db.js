const { MongoClient } = require('mongodb');

let dbConnection;

async function connectToDatabase() {
    if (dbConnection) return dbConnection;
    
    const client = new MongoClient(process.env.MONGODB_URI);
    
    try {
        // TAREA 3: Esta línea debe estar presente
        await client.connect();
        console.log('Connected to MongoDB');
        dbConnection = client.db();
        return dbConnection;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}

module.exports = { connectToDatabase };