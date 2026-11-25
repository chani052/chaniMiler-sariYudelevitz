import lessonModel from '../Models/model.js'

export const creatHomwork =async (data)=>{
    try{
        const newLesson = new lessonModel(data);
        const result = await newLesson.save();
        return result;
    }
    catch (e){
        console.error('error in creatHomwork: ', e);
    }
}

export const getAllHomwork = async ()=>{
    try{
        const result = await lessonModel.find();    
    return result;
    }
    catch (e){
        console.error('error in getAllHomwork: ', e);
    }

}
export const getHomworkById = async (id)=>{
    try{
        const result = await lessonModel.findById(id);    
    return result;
    }   
    catch (e){
        console.error('error in getHomworkById: ', e);
    }
}
export const updateHomwork = async (id, data)=>{
    try{
        const result = await lessonModel.findByIdAndUpdate(id, data, {new: true});
        return result;  

    }
    catch (e){
        console.error('error in updateHomwork: ', e);
    }
}
export const deleteHomwork = async (id)=>{
    try{
        const result = await lessonModel.findByIdAndDelete(id);
        return result;
    }
    catch (e){
        console.error('error in deleteHomwork: ', e);
    }
}
