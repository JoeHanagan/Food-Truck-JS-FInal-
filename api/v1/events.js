const router = require('express').Router()
const { getCollection } = require('../../dbconnect')

const getEventCollection = () => getCollection('PeelOnWheelsAPI', 'Events')

//Event endpoint
router.get('/events', async (_, response) => {
    try {
        const collection = await getEventCollection();
        const events = await collection.find({}).toArray();
        response.send(events);
    } catch (error) {
        console.error("Database Error:", error);
        response.status(500).send({ error: 'Failed to retrieve events', details: error.message });
    }
});

//get event by id
router.get('/events/:id', async (request, response) => {
    const eventId = Number(request.params.id)
    if (!Number.isSafeInteger(eventId) || eventId < 1) {
        return response.status(400).send({ error: 'Invalid Event ID' })
    }

    const collection = await getEventCollection()
    const foundEvent = await collection.findOne({
        $or: [{ _id: eventId }, { id: eventId }]
    })

    if (!foundEvent) {
        return response.status(404).send({ error: 'Event not found' })
    }

    response.send(foundEvent)
})

module.exports = router;