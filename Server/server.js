import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './Configs/db.js'
import connectCloudinary from './Configs/cloudinary.js'
import userRouter from './Routes/userRoute.js'
import productRouter from './Routes/productRoutes.js'
import cartRouter from './Routes/cartRoutes.js'
import orderRouter from './Routes/orderRoutes.js'

//App Config
const app = express()
const port = process.env.PORT  || 4000
connectDB()
connectCloudinary()

//MiddleWares
app.use(express.json())
app.use(cors())

//Api Endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

// Server Controller
app.get('/', (req, res) => res.send('Server is live'))

app.listen(port, ()=> console.log(`Server is listening to PORT: ${port}`) )

