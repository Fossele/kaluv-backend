import express from 'express';
import cookieParser from 'cookie-parser';



const app = express();

app.use(express.json());
app.use(cookieParser())



//import routes
import userRouter from './routes/user.route.js';
import productRouter from './routes/product.route.js';
import cartRouter from './routes/cart.routes.js'
import { notFound } from './middleware/notFound.js';



//routes declaration
app.use('/api/v1/users', userRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/cart", cartRouter);


app.all('*any', notFound);

export default app;
