import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    email :{
        type: String,
        required:[true,'Email is required'],
        trim:true,
        unique:[true,"Email must be unique!"],
        minLength:[5,"Email must have 5 characters"],
        lowercase:true,
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[5,"Password must have contains 5 characters"],
        select:true
    },
    verified:{
        type:Boolean,
        default:false
    },
    verificationCode:{
        type:String,
        select:false
    },
    verificationCodeValidation:{
        type:Number,
        select:false
    },
    forgotPasswordCode:{
        type:String,
        select:false
    },
    forgotPasswordCodeValidation:{
        type:Number,
        select:false
    }
},{
    timestamps:true
})

const User = mongoose.model("User",userSchema)

export default User