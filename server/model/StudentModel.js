//this is file for creating schema of our mongodb database
import mongoose from "mongoose";


const NewSchema = new mongoose.Schema({
  id:{
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  course: {
    type: String,
    required: true
  }
}, {timestamps: true});


export default mongoose.model('Studeent', NewSchema);
