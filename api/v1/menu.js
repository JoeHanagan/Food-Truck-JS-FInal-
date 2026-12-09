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

//get menu item by id
router.get('/menu/:id', async (request, response) => {
    const menuId = Number(request.params.id)
    if (!Number.isSafeInteger(menuId) || menuId < 1) {
        return response.status(400).send({ error: 'Invalid Menu ID' })
    }

    const collection = await getMenuCollection()
    const foundMenuItem = await collection.findOne({
        $or: [{ _id: menuId }, { id: menuId }]
    })

    if (!foundMenuItem) {
        return response.status(404).send({ error: 'Menu item not found' })
    }

    response.send(foundMenuItem)
})


module.exports = router;