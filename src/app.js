import express from 'express'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors())

import geminiRouter from './routes/gemini.routes.js'

app.use("/api/v1/ai", geminiRouter)

export { app }