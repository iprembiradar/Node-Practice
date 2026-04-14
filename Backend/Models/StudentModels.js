import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({

    name : {
        type : String,
        requird :true, 
        trim: true
    },
    age :{
        type : Number,
        requird: true,

    },
    phonenumber:{
        type:Number,
        requird :true,
        min:10,
        max:10,
        unique:true,
        index:true
    },
    address :[
        {
            state :{
                type: String,
                requird:true
            },
            city :{
                type :String,
                requird: false
            },
            Pin :{
                type :Number,
                requird :false
            }
        }
    ],

gender:{
    type :String,
    requird :false
},
rollNumber:{
        type:Number,
        required:true,
        unique:true
    },
    batch:{
        type:String,
    },
    dob:{
        type:String,
    },
    fees:{
        type:String,
    },
    document:[
        {

        }
    ],

 email:{
        type:String,
        required:true,
        unique:true,
        index:true
    },

},{
    timestamps :true
})
export const Student = mongoose.model("Student ",StudentSchema)