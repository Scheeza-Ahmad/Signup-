import express from "express"
import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import "dotenv/config"
import cors from "cors"

const PORT=process.env.PORT||5000
const MongoURI=process.env.MongoURI
const app=express();
app.use(cors());

app.use(express.json());

mongoose.connect(MongoURI)
    .then(()=>{
        console.log(`Connection established`);
    })
    .catch((error)=>{
        console.log(`Connection with mongoose is not established ${error}`);
    }
    )


const customerSchema=new mongoose.Schema({
    FirstName:{
        type:String,
        lowercase:true,
        required:true
    },
    MiddleName:{
        type:String,
        required:false,
        lowercase:true
    },
    LastName:{
        type:String,
        required:true,
        lowercase:true
    },
    Gender:{
        type:String,
        enum:['M','F','O'],
        required:true,
        uppercase:true
    },
    DOB:{
        type:Date,
        required:true,
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        validate: {
            validator: function(value){
                return /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).+$/.test(value);
            },
            message: "Password must contain at least one letter, one number, and one special character"
        }
    },email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true
    },
},{timestamps:true});
customerSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});
export const customer=mongoose.model('customer',customerSchema);



app.post('/api/signup',async(req,res)=>{
    try{
        const frontendData=req.body;
        console.log(frontendData);
        const existingUser=await customer.findOne({email:frontendData.email});
        if(existingUser){
            return res.status(400).json({message:'User already exsists ! please signup!'});
        }

        const newCustomer=new customer(frontendData);
        await newCustomer.save(); 
        res.status(201).json({message:"Customer created sucessfully"});
    }
    catch(error){
        console.log(`There is some error ${error}`);
        res.status(400).json({error: error.message});
    }
});


app.listen(PORT,()=>{
    console.log(`App is listening at : ${PORT}`)
})