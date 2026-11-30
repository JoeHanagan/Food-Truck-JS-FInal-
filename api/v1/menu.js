const router = require('express').Router()
const { getCollection } = require('../../dbconnect')

const getMenuCollection = () => getCollection('PeelOnWheelsAPI', 'Menu')

//Menu endpoint
router.get('/menu', async (_, response) => {
    try {
        const collection = await getMenuCollection();
        const menuItems = await collection.find({}).toArray();
        response.send(menuItems);
    } catch (error) {
        console.error("Database Error:", error); // <-- This will show the real error in your terminal
        response.status(500).send({ error: 'Failed to retrieve menu items', details: error.message });
    }
});


module.exports = router;