import { Hono } from 'hono'
import { bookRouter } from './routes/books'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(
    '/*',
    cors({
        origin: 'http://localhost:5173',
        allowMethods: ['POST', 'GET', 'OPTIONS'],
        allowHeaders: ['Content-Type', 'Authorization'],
        exposeHeaders: ['Content-Length', 'X-Kuma-Revision'],
        maxAge: 600,
        credentials: true
    })
)
app.route('/books', bookRouter)

export default app 