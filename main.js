import dbConnect from './dal/mongoDBconect.js'
import express from 'express';
import cors from 'cors';
import homeworkRouter from './routers/homWorkRouter.js'
await dbConnect()

const port = 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use('/homework', homeworkRouter);


// app.get('/', (req, res) => {
//     res.send('Welcome to the Homework API');
// });
    
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});