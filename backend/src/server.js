import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import placesRouter from './routes/places.js'
import moodsRouter from './routes/moods.js'
import geocodeRouter from './routes/geocode.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/places', placesRouter)
app.use('/api/moods', moodsRouter)
app.use('/api/geocode', geocodeRouter)

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
})
