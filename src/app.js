import express from 'express';
import cors from "cors";

const app = express();

app.use(express.json())
app.use(cors)

//import routes
import userRouter from './routes/user.route.js';


//routes declaration
app.use('/api/v1/users', userRouter);



export default app;
