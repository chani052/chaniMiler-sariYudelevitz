import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
    name: String,
    age: Number
});

const lessonModel = mongoose.model('HomeWork', lessonSchema, 'homeWork');
export default lessonModel;
