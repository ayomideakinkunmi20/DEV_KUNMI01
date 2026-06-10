const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./route/userRoute')


const live_url
 = "mongodb+srv://Harbornbor:<db_Harbornbor01@cluster0.sb7x8lt.mongodb.net/?appName=Cluster0"
const local_url = "mongodb://localhost:27017/userDB"
mongoose.connect(local_url)
.then(() => console.log("mongodb connected"))
.catch((error) => console.log("unable to connect mongodb", error));

const app = express();
app.use(express.json());
app.use(cors());
const port = 8080;

app.use("/api/v1/user", router);
app.get('/',(req , res)=>{
    res.send("api is u and running")
});

app.listen(port);
console.log(`app is at ${port} beside your area listening`);