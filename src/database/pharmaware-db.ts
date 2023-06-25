import {Client} from "pg";

// Configure the connection settings
const client = new Client({
    user: 'your_username',
    host: '5432',
    database: 'pharmaware_database',
    password: '#system32@32',
    port: 5432, // Default PostgreSQL port
});

// Connect to the PostgreSQL server
export default client.connect()
    .then(() => console.log('Connected to PostgresSQL'))
    .catch((error) => console.error('Error connecting to PostgreSQL:', error));
