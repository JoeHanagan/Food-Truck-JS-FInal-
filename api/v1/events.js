const router = require('express').Router()
const { getCollection } = require('../../dbconnect')

const getEventCollection = () => getCollection('PeelOnWheelsAPI', 'Events')

//Event endpoint
router.get('/event', async (_, response) => {
    try {
        const collection = await getEventCollection();
        const events = await collection.find({}).toArray();
        response.send(events);
    } catch (error) {
        console.error("Database Error:", error);
        response.status(500).send({ error: 'Failed to retrieve events', details: error.message });
    }
});


module.exports = router;