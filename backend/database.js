const mongoose=require("mongoose");




mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("DB Connected Successfully!") 
})
.catch((err)=>{
    console.log("DB not connected")
})




//Trainer Schema
const trainerschema = mongoose.Schema({
    id:String,
    name:String,
    subject: {
        type: String,
        ref: "Subject"
    }
})



//Subject Schema
const subjectschema=mongoose.Schema({
    name:String,
    description:String
})

const TrainerDB=mongoose.model("Trainer",trainerschema);
const SubjectDB=mongoose.model("Subject",subjectschema);

module.exports={
    TrainerDB,
    SubjectDB
}