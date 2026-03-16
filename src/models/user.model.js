import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    username:{
        unique:[true,"This name is already exist."],
        type:String,
        required:[true,"The username is required."],
        trim:true,
    },
    email:{
        unique:[true,"This email is already exist."],
        type:String,
        required:[true,"email is required."],
        lowercase:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
        minlength:6,
        select:false
    }
})

// userSchema.pre('save',async function(){
//     if(!this.isModified('password')){
//         return next();
//     }

//     this.password=await bcrypt.hash(this.password,10)
// })

// userSchema.methods.comparePassword = function (candidatePassword) {
//     return bcrypt.compare(candidatePassword, this.password);
// };

const userModel=mongoose.model("users",userSchema)
export default userModel