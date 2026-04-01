const express = require('express');
const {connectMonoDb} = require('./connection')
const {logReqRes} = require("./middlewares/index")
const userRouter = require('./routes/user');


const app = express();
const port = 8000;

// Connecrion 
connectMonoDb("mongodb://127.0.0.1:27017/youtude-app-1").then(()=>{
    console.log("mongoDb is started")
})
app.use(express.urlencoded({extended:false}));
app.use("/api/users",userRouter);
app.use(logReqRes('lod.txt'));


app.listen(port,()=>{
    console.log(`server is started : ${port}`)
})
