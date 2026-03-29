import mongoose from 'mongoose';
import Studeent from '../model/StudentModel.js';

//GET ALL STUDENTS
export const getallStud = async (req, res) => {
    const Studes = await Studeent.find({}).sort({createdAt: -1});
    res.status(200).json(Studes);
};

//GET A STUDENT
export const getStud = async (req, res) => {
    const { id } = req.params;
       
     //this is for the uni-id the mongodb specify 
    // if(!mongoose.Types.ObjectId.isValid(id)) {
    //     return res.status(404).json({error: "The specified id doesn't exists"})
    // }

      //use custom field `id` not `_id`
    const Stude = await Studeent.findOne({id: Number(id)});

    if(!Stude) {
      return  res.status(404).json({error: "Not Found🛰️"})
    }

    res.status(200).json(Stude)
}


//POST A STUDENT
export const postStud =  async (req, res) =>{
    const {id, name, age, course} = req.body;
    try {
        const NewStu = await Studeent.create({id, name, age, course});
        res.status(200).json(NewStu);
    } catch(error) {
        res.status(400).json({error: "error creating the stuudent"});
    }
}

//UPDATE THE STUDENT
export const UpStude = async (req, res) => {
    const { id } = req.params;
    

    // if(!mongoose.Types.ObjectId.isValid(id)){
    //     return res.status(404).json({error: "Specified Id Not Found/Not correct"});
    // }

    try{
    const UpdateStude = await Studeent.findOneAndUpdate(
        
        {id:Number(id) }, 
        { ...req.body}, 
        {new: true});
        if(!UpdateStude){
            return res.status(404).json({error: "Student Not Founnd"});
        }

        return res.status(200).json(UpdateStude)

    } catch {
        return res.status(500).json("Internal Server Error")
    }
}

//DELETE THE STUDENT
export const deleteStude = async (req, res) => {
    const { id } = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: "Student not found"});
    }

    try{
        const Sdelete = await Studeent.findByIdAndDelete(id);

        if(!Sdelete){
            return res.status(400).json({error: "error deleting the student"});
        }

        return res.status(200).json(Sdelete)
    } catch {
        return res.status(500).json({error: "student not deleted"})
    }
}