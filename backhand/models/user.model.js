import mongoose from "mongoose";


// create  userSchema
 const userSchema=new mongoose.Schema({
    fullName:{
         type: String,
         require:true
    },
    email:{
        type: String,
         require:true,
         unique: true
    },
    password:{
        type : String
    },
    mobile : {
        type: String,
         require:true,
    },
    role : {
        type : String,
        enum:["user", "owner", "deliverBoy"],
        require : true
    }
 },{timestamps:true})

 // create UserModel

 const User = mongoose.model("User", userSchema);

 export default User;