import mongoose from "mongoose";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 64,
    },
    refreshToken: {
        type: String,
    },

},{timestamps:true});

userSchema.pre('save',async function(){
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
})

userSchema.methods.isPasswordMatch = function(password){
    return bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken = function(){
    retur
}

export const User = mongoose.model('User',userSchema) 