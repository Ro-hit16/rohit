import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDb from './config/mongoDb.js';
import { clekWebhooks } from './Controllers/webhook.js';

const app = express()

//middelwares
app.use(express.json())
app.use(cors())

await connectDb()

const port = process.env.PORT || 4000
//Routes
app.get(('/'),(req,res)=>{
 res.send("Jai Shree Krishna")
})
app.post('/clerk',express.json(),clekWebhooks)


app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`)
})

