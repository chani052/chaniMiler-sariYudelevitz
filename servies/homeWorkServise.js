import {creatHomwork,getAllHomwork,getHomworkById,deleteHomwork,updateHomwork} from '../dal/crud/homWork.js'

export const createHomeworkService = async (data) => {
    try {
        const result = await creatHomwork(data);
        return result;
    } catch (error) {
        console.error('Error in createHomeworkService: ', error);
        throw error;
    }
};

export const getAllHomeworkService = async () => {
    try {
        const result = await getAllHomwork();
        return result;
    } catch (error) {
        console.error('Error in getAllHomeworkService: ', error);
        throw error;
    }
};

export const getHomeworkByIdService = async (id) => {
    try {
        const result = await getHomworkById(id);
        return result;
    } catch (error) {
        console.error('Error in getHomeworkByIdService: ', error);
        throw error;
    }
};

export const updateHomeworkService = async (id, data) => {
    try {
        const result = await updateHomwork(id, data);
        return result;
    } catch (error) {
        console.error('Error in updateHomeworkService: ', error);
        throw error;
    }
};

export const deleteHomeworkService = async (id) => {
    try {
        const result = await deleteHomwork(id);
        return result;
    } catch (error) {
        console.error('Error in deleteHomeworkService: ', error);
        throw error;
    }
};