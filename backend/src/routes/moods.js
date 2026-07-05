import { Router } from 'express'
import { moodConfig } from '../config/moodConfig.js'

const router = Router()

router.get('/', (req, res) => {
  const moods = Object.keys(moodConfig).map((key) => ({ key, ...moodConfig[key] }))
  res.json(moods)
})

export default router
