import express from 'express';
import { getAllHomeworkService, getHomeworkByIdService, createHomeworkService, updateHomeworkService, deleteHomeworkService } from '../servies/homeWorkServise.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = await getAllHomeworkService();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const result = await getHomeworkByIdService(req.params.id);
        if (!result) {
            return res.status(404).json({ error: 'Homework not found' });
        }
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const result = await createHomeworkService(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const result = await updateHomeworkService(req.params.id, req.body);
        if (!result) {
            return res.status(404).json({ error: 'Homework not found' });
        }
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const result = await deleteHomeworkService(req.params.id);
        if (!result) {
            return res.status(404).json({ error: 'Homework not found' });
        }
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router;
