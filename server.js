require('dotenv').config();

const express = require('express')
const mongoose= require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const PORT = process.env.PORT || 5000

const app = express()

app.use(cors({
    origin: '',
    methods: ['GET',"POST", "DELETE", "PUT"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma",
    ],
    credentials: true
}))

mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Connected to Mongodb Database")
        })
        .catch((err) => {
            console.log({message: "Mongodb connection error", error: err})
        })

app.use(cookieParser())
app.use(express.json())

app.listen(PORT, () => {
    console.log("Connected to server")
})