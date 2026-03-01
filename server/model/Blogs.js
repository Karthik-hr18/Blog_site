import mongoose from "mongoose"

const blogSchema = new mongoose.Schema({
        name:{
                type:String,
                required : true
        },
        author:{
                type:String,
                required : true
        },
        description:{
                type:String,
                required : true
        },
        date:{
            type:Date,
            required:true,
        },
        image:{
            type:String,
        },

        
},
{timestamps:true}
)

export default mongoose.model("Blog",blogSchema )