require('dotenv').config();

const express = require('express')
const mongoose= require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const PORT = process.env.PORT || 5000

const authRouter = require('./routes/auth/auth-route')
const adminProductsRouter = require("./routes/admin/productsRoute");
const shopProductsRouter = require("./routes/shop/products-route")

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [
  'http://localhost:5173', 
  'http://localhost:3000'
];

const app = express()

// Replace your current CORS config with this:
const corsOptions = {
  origin: 'http://localhost:5173', // Explicit origin (no wildcard)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control'],
  credentials: true, // This is crucial
  optionsSuccessStatus: 200 // For legacy browser support
};

app.use(cors(corsOptions));

// app.use(cors({
//     origin: allowedOrigins,
//     methods: ['GET',"POST", "DELETE", "PUT"],
//     allowedHeaders: [
//         "Content-Type",
//         "Authorization",
//         "Cache-Control",
//         "Expires",
//         "Pragma",
//     ],
//     credentials: true
// }))

mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Connected to Mongodb Database")
        })  
        .catch((err) => {
            console.log({message: "Mongodb connection error", error: err})
        })

app.use(cookieParser())
app.use(express.json())

app.get('/test', (res, req) => {
    res.send("Test successful!")
})

app.use('/api/auth', authRouter )
app.use("/api/admin/products", adminProductsRouter);

// shop
app.use("/api/shop/products", shopProductsRouter);

app.listen(PORT, () => {
    console.log("Connected to server")
})