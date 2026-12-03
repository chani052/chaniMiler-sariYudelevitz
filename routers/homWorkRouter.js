import express from 'express';
import { getAllHomeworkService, getHomeworkByIdService, createHomeworkService, updateHomeworkService, deleteHomeworkService } from '../servies/homeWorkServise.js';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';


const router = express.Router();
const secrety = '2fjfff.@#455i;tl;kle';
const users = [{ 'id': 23, 'name': 'Sara', 'password': '111' }, { 'id': 89, 'name': 'Rivka', 'password': '222' }, { 'id': 404, 'name': 'Rachel', 'password': '333' }];


const logMiddleware = (req, res, next) => {
    const method = req.method;
    const url = req.url;
    const time = new Date().toISOString();
    console.log(`the${method} from${url} came at${time} oclock`);
 next();
}   


router.post('/login', (req, res) => {
    const { name, password } = req.body;
    const currentUser = users.find((user) => user.name === name && user.password === password);
    if (!currentUser) {
        return res.status(403).send('User name or password is not valid!');
    }
    else{
        let tocken = {'userId': currentUser.id};
        tocken = jwt.sign(tocken, secrety);
        res.cookie('loginTocken',tocken,{
            httpOnly: true,
            maxAge: 3600*1000, 
            path: '/'
        });
        res.send('Login successful');
    }
});

router.get('/', (req, res) => {
    try{
        const tocken = req.cookies.loginTocken;
        const decodeTocken = jwt.verify(tocken, secrety);
        const userId = decodeTocken.userId;
        const user = users.find((user) => user.id === userId);
        res.send(`Hello ${user.name}`);
    }
    catch{
        res.status(401).send('you have to login again');
    }
});

// router.get('/',logMiddleware, async (req, res) => {
//     try {
//         const result = await getAllHomeworkService();
//         res.json(result);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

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
