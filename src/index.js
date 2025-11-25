import express from 'express'
import dotenv from "dotenv";
dotenv.config();

import connection from './config/connection.js'

const PORT = process.env.PORT || 5000;

const app = express();
connection();

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log('Server is running on port 3000');
});