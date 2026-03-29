import express from 'express';
import { getallStud, getStud, postStud, UpStude, deleteStude } from '../Cruds/RESTFulApis.js';



const student = express.Router();

//GET STUDENTS
student.get('/', getallStud);

//GET A SINGLE STUDENT
student.get('/:id', getStud)

//POST  A STUDENT
student.post('/', postStud)

//PUT A STUDENT
student.put('/:id', UpStude)

//UPDATE A STUDENT
student.patch('/:id', UpStude);

//DELETE A STUDENT
student.delete('/:id', deleteStude)


export default student;