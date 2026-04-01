const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true,
    },
    lastName:{
        type: String,
    },
    email :{
        type : String,
    },
    jobTittle :{
            type:String,
        },
         gender :{
            type:String,
         },

        },{timestamp:true} );
      const User = mongoose.model("user",userSchema);
      module.exports= User;


