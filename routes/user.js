const express = require("express");
const {handleGetAll,handlegetUserbyId,handlepatchbyId,handledeletebyId,handleCreateuser} = require('../controllers/user')
const router =  express.Router();


// router.get("/",async(req,res)=>{
//     const allDbUsers = await User.find({})
//     const html = `
//     <ul>
//     ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
//     </ul>
//     `;
//     res.send(html); 
// })

// router.get('/',async(req,res)=>{
//     const allDbUsers = await User.find({});
//     return res.json(allDbUsers);
// })
router.route("/")
.get(handleGetAll)
.post(handleCreateuser);
router.route('/:id')
.get(handlegetUserbyId)
.patch(handlepatchbyId)
.delete(handledeletebyId)
module.exports = router;
// .get(async(req,res)=>{
//     const user = await User.findById(req.params.id);

//     if(!user) return res.status(404).json({msg:"user not found"});
//     return res.json(user);
// })
// .patch(async(req,res)=>{
//     await  User.findByIdAndUpdate( req.params.id ,{lastName : "changed"});

     
//     return res.json({status:"sucess"})
// })
// .delete( async(req,res)=>{
//     await User.findByIdAndDelete(req.params.id);
    
//     return res.json({status:"Sucess"})
// })
// router.post("/",async(req,res)=>{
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
//     console.log("result :", result);
//     return res.status(201).json({msg : "succes"});
// });


