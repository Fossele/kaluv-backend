import express from 'express';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import cors from "cors";
//import fileUpload from 'express-fileupload';


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors(
	{origin: process.env.FRONTEND , credentials: true}
));
//app.use(fileUpload());



// 1. Configure the rate limiter
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per window
	message: 'Too many requests from this IP, please try again later.',
	standardHeaders: 'draft-8', // combines RateLimit headers into one
	legacyHeaders: false, // Disable X-RateLimit-* headers
});

// 2. Apply the rate limiter globally to all requests
app.use(limiter);

// 3. Or apply it only to a specific sensitive route
const loginLimiter = rateLimit({
	windowMs: 60 * 1000, // 1 minute
	limit: 5, // Limit each IP to 5 login attempts per minute
	message: 'Too many login attempts. Try again in a minute.',
});



//import routes
import userRouter from './routes/user.route.js';
import productRouter from './routes/product.route.js';
import cartRouter from './routes/cart.routes.js'
import { notFound } from './middleware/notFound.js';
import { addItemToCart } from './controllers/cart.controller.js';



//routes declaration
app.use('/api/v1/users', userRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/cart", cartRouter);


app.all('*any', notFound);

export default app;
