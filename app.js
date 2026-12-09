const express = require('express');
const path = require('path');
require('./dbconnect'); // Connects to MongoDB using your dbconnect.js file

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mount the physical api/v1/menu router
const menuRoute = require('./api/v1/menu');
app.use('/api/v1', menuRoute);

// Mount the physical api/v1/event router
const eventRoute = require('./api/v1/events');
app.use('/api/v1', eventRoute);

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});