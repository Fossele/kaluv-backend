import express from 'express';


const app = express();

app.use(express.json())


//import routes
import userRouter from './routes/user.route.js';

import productRouter from './routes/product.route.js';
import { notFound } from './middleware/notFound.js';


//routes declaration
app.use('/api/v1/users', userRouter);
app.use("/api/v1/products/", productRouter);


app.all('*any', notFound);

export default app;
