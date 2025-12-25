require("dotenv").config();
const express=require("express");
const cors = require("cors");
const path = require("path");
const mongoose=require("mongoose");
const { TrainerDB, SubjectDB } = require("./database");

const app=express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "frontend")));





//add trainer
app.post("/trainer",async function(req,res){
    const trainer = req.body;

    try{
        await TrainerDB.create({
        id:trainer.id,
        name:trainer.name,
        subject:trainer.subject
    })
   
    res.json({
        msgs:"Trainer Created"
        })
    }

    catch(err){
        res.status(400).json({
            mssg:"Error : Trainer not created!"
        })
    }
    
}) 








//get all trainers
app.get("/trainer",async function(req,res){

    try{
        const alltrainers = await TrainerDB.find();
        res.json({
        alltrainers
        })
    }
    catch(err){
        res.status(400).json({
            mssg:"Error fatching trainer!"
        })
    }
    
})





//get specific trainer using id
app.get("/trainer/:id",async function (req,res){

    try{
        const trainerid=req.params.id
        const findtrainer=await TrainerDB.findOne({id:trainerid})
        
        if(!findtrainer){
            return res.status(400).json({
                mssg:"Trainer not found!"
            })
        }

        res.json({
            findtrainer
        })

    }
    
    catch(err){
        res.status(400).json({
            mssg:"Error fetching trainer"
        })
    }

})








//delete specific trainer
app.delete("/trainer/:id",async function(req,res){

    try{
        const trainerid=req.params.id;
        const deletedtrainer=await TrainerDB.findOneAndDelete({id:trainerid});
        
        if(!deletedtrainer){
            return res.status(400).json({
                mssg:"Trainer not found!"
            })
        }

        res.json({
            mssg:"Trainer deleted successfully!"
        })
    }

    catch(err){
        res.json({
            mssg:"Error deleting trainer!"
        })
    }
    

})







//get trainers by subject
app.get("/trainer/:subject/topic",async function(req,res){
    try{
        const getsubject=req.params.subject
        const findtrainer=await TrainerDB.find({subject:getsubject})

        if(!findtrainer){
            res.status(400).json({
                mssg:"No trainer with this subject"
            })
        }
        res.json({
            findtrainer
        })
    }
    catch(err){
        res.status(400).json({
            mssg:"Error in fetching trainer"
        })
    }
})








//-------------------------------Subject API's------------------------------------





//Add new subject 
app.post("/subject",async function (req,res){

    const subject=req.body;

    try{
        await SubjectDB.create({
            name:subject.name,
            description:subject.description
        }) 
        res.json({
            mssg:"Subject Created!"
        })
    }
    catch(err){
        res.status(400).json({
            mssg:"Error: Subject not created"
        })
    }
})







//get all subjects
app.get("/subject",async function(req,res){

    try{
        const allsubject=await SubjectDB.find();
        res.json({
            allsubject
        })
    }
    catch(err){
        res.status(400).json({
            mssg:"Error in finding subjects!"
        })
    }
})







//get list of trainers who teaches subject
app.get("/subject/:id", async function(req, res) {
    try {


        const subjecid = req.params.id;


        // find subject by id
        const subject = await SubjectDB.findById(subjecid);
        if (!subject) {
            return res.status(400).json({ mssg: "Subject not found!" });
        }


        // find trainers by subject.name
        const trainers = await TrainerDB.find({ subject: subject.name });

        res.json({
             subject, trainers 
            });
    } 
    catch (err) {
        res.status(500).json({ mssg: "Error fetching subject with trainers" });
    }
});









app.listen(3000);