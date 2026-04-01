
 const User = require('../Models/user');
async function handleGetAll(req,res){
    const allDbUsers = await User.find();
    return res.json(allDbUsers);
}


async function handlegetUserbyId (req,res){
         const user = await User.findById(req.params.id);
         if(!user) return res.status(404).json({error : "user not found"});
         return res.json(user);
}


async function handlepatchbyId(req,res){
    await User.findByIdAndUpdate(id.params.id, {lastname:"changed"});
    return res.json({status : "ok"});
}


async function handledeletebyId(req,res){
    
    await User.findByIdAndDelete(req.params.id);
    
    return res.json({status:"Sucess"})
}

async function handleCreateuser(req,res){
     const body = req. body;
    if(!body || !body.first_name ||!body.last_name || !body.email || ! body.gender || !body.job_tittle ){
        return res.status(400).json({msg:"All feid are required"})
    }
    const result = await User.create({
        firstName : body.first_name ,
        lastName:body.last_name,
        email:body.email,
        gender:body.gender,
        jobTittle :body.job_tittle,
    })
    console.log("result :", result);
    return res.status(201).json({msg : "succes"});
}

module.exports  ={
    handleGetAll,
    handlegetUserbyId,
    handlepatchbyId,
    handledeletebyId,
    handleCreateuser,
}