const express = require("express");
const {handleGetAll,handlegetUserbyId,handlepatchbyId,handledeletebyId,handleCreateuser} = require('../controllers/user')
const router =  express.Router();


router.get("/",async(req,res)=>{
    const allDbUsers = await User.find({})
    const html = `
    <ul>
    ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
    </ul>
    `;
    res.send(html); 
})

router.get('/',async(req,res)=>{
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
})
router.route("/")
.get(handleGetAll)
.post(handleCreateuser);
router.route('/:id')
.get(handlegetUserbyId)
.patch(handlepatchbyId)
.delete(handledeletebyId)
module.exports = router;


