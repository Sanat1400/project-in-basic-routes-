const express = require('express');
// const users =  require("./MOCK_DATA.json")
const {connectMonoDb} = require('./connection')
const {logReqRes} = require("./middlewares/index")
const userRouter = require('./routes/user');
// const { type } = require('os');

const app = express();
const port = 8000;

// Connecrion 
connectMonoDb("mongodb://127.0.0.1:27017/youtude-app-1").then(()=>{
    console.log("mongoDb is started")
})

// mongoose.connect("mongodb://127.0.0.1:27017/youtude-app-1")
// .then(()=> console.log("Data base is connected"))
// .catch(err=> console.log("Monogo Error",err));
// const  userSchema = new mongoose.Schema({
//     firstName:{
//         type:String,
//         required : true,
//     },
//     lastName :{
//         type: String,
//     },
//     email:{
//         type : String,
//         required : true,
//         unique: true,
//     },
//     jobTittle :{
//         type:String,
//     },
//      gender :{
//         type:String,
//      },

// },{timestamps:true});

// const User= mongoose.model("user",userSchema);
app.use(express.urlencoded({extended:false}));
// app.use((req,res,next)=>{
//     fs.appendFile('lod.txt',`\n ${Date.now()}:${req.ip} : ${req.method} : ${req.path}`,(err,data)=>{
//               next()
//     }) 
// })
// app.get("/users",async(req,res)=>{
//     const allDbUsers = await User.find({})
//     const html = `
//     <ul>
//     ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
//     </ul>
//     `;
//     res.send(html); 
// })

// app.get('/api/users',async(req,res)=>{
//     const allDbUsers = await User.find({});
//     console.log(req.headers);
//     res.setHeader("x-MyName","SanatGarg");  // custom Header

//     return res.json(allDbUsers);
// })
// app.route('/api/users/:id')
// .get(async(req,res)=>{
//     const user = await User.findById(req.params.id);
//     //  const id = Number(req.params.id);    
//     // const user = users.find((user)=>user.id == id);

//     if(!user) return res.status(404).json({msg:"user not found"});
//     return res.json(user);
// }).patch(async(req,res)=>{
//     await  User.findByIdAndUpdate( req.params.id ,{lastName : "changed"});

     
//     return res.json({status:"sucess"})
// })
// .delete( async(req,res)=>{
//     await User.findByIdAndDelete(req.params.id);
    
//     return res.json({status:"Sucess"})
// })
// app.post("/api/users",async(req,res)=>{
//     const body = req. body;
//     if(!body || !body.first_name ||!body.last_name || !body.email || ! body.gender || !body.job_tittle ){
//         return res.status(400).json({msg:"All feid are required"})
//     }
//     const result = await User.create({
//         firstName : body.first_name ,
//         lastName:body.last_name,
//         email:body.email,
//         gender:body.gender,
//         jobTittle :body.job_tittle,
//     })

//     // not use in monogo db 
//     // users.push({...body,id: users.length+1});
//     // fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
//     //     return res.status(201).json({status : "Sucess",id: users.length});
//     // })
//     console.log("result :", result);

//     // return res.json({status : "pending"});
//     return res.status(201).json({msg : "succes"});
// });


// app.patch("/app/users/:id",(req,res)=>{
//     return res.json({status : "pending"});
// });
// app.delete("/app/users/:id",(req,res)=>{
//     return res.json({status : "pending"});
// });
app.use("/api/users",userRouter);
app.use(logReqRes('lod.txt'));


app.listen(port,()=>{
    console.log(`server is started : ${port}`)
})