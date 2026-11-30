
const router = require('express').Router()

router.get('/', (_, response) => {
    response.sendFile('index.html', { root: 'public' })
})

router.get('/:identifier', (_, response) => {
    response.sendFile('index.html', { root: 'public' })
})

module.exports = router