const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors({
    origin: ['http://localhost:3000']
}))

app.get('/health', (req,res) => {
    res.json({health: 'The server is healthy :)'})
})

app.listen(3000, () => {
    console.log('Express server is running...')
})