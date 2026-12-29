import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

const app = express()

const PORT = Number(process.env.PORT || 4000)

app.disable('x-powered-by')

app.use(helmet())

app.use(
    cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    })
)

app.use(
    rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    })
)

app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_req, res) => {
    res.status(200).json({
    status: 'ok',
    service: 'Portfolio API',
    timestamp: new Date().toISOString(),
    })
})

app.use((_req, res) => {
    res.status(404).json({
    error: 'Ruta no encontrada',
    })
})

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`)
})