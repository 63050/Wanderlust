const mongoose=require("mongoose");
const Schema=mongoose.Schema;
//this npm package called passport creates username and password which are hashed and salted
//this passport is a authentication middleware used with express
const passportLocalMongoose=require("passport-local-mongoose").default || require("passport-local-mongoose");


//no need to mention username and password as passport will by default create them
const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose);
module.exports=mongoose.model("User",userSchema);


