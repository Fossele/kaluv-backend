import Stripe from "stripe";
//import app from "../app.js";
import userCart from "../utils/userCart.js"
import { CartItem } from "../models/cartItem.model.js";
import { Product } from "../models/product.model.js";
import { Order } from "../models/order.model.js";
import { Payment } from "../models/payment.model.js";
import mongoose from "mongoose";


/*
## payment.controller.js & Order Management
Processes transactions and transitions carts into finalized orders. Note that you may want to introduce an order.controller.js to match your order.model.js to separate order records from raw payment processing.

* checkoutSession: Creates a payment intent or session (e.g., Stripe, PayPal).
* verifyPayment: Handles payment webhooks to confirm successful transactions.
* createOrder: Converts cart items into a permanent order record upon payment success.
* getUserOrders: Fetches the order history for the logged-in user.
* getOrderById: Retrieves specific summary and tracking info for one order.
* updateOrderStatus: (Admin only) Changes status flags (e.g., Processing, Shipped, Delivered).
* getAllOrders: (Admin only) Lists every order in the system for fulfillment tracking.

*/

const stripe = Stripe(`${process.env.STRIPE_API_KEY}`);

const checkoutSession = async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Sample Product',
            // Add more product details here as needed
          },
          unit_amount: 1000, // Amount in cents
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: 'https://yourwebsite.com/success',
    cancel_url: 'https://yourwebsite.com/cancel',
  });
  res.json({ id: session.id });
};


const createOrder = async (req, res) => {
  try {
    const user = req.user;
    const cart = userCart(user._id);
    const usersCartItems = await CartItem.find({ cartId: cart._id });
    const orderItems = [];

    for (let cartItem of usersCartItems) {
      let product = await Product.findById(cartItem.productId);
      let orderItem = {
        name: product.name,
        description: product.description
        , price: product.price,
        quantity: cartItem.quantity//Yes, the quantity is from the cartItem not from the Product. You are not buying all!
      }
      orderItems.push(orderItem);
    }

    const payment = await Payment.create();

    const paymentSnapShot = {
      userId: payment.userId,
      currency: payment.currency,
      amount: payment.amount,
      method: payment.method
      , status: payment.status, // Stripe's unique identifier for this checkout flow (starts with pi_...)
      stripePaymentIntentId: payment.stripePaymentIntentId,
      // Stripe's unique receipt/charge identifier (starts with ch_...)
      stripeChargeId: payment.stripeChargeId
    }

    const order = await Order.create(user._id, { username: user.username }, orderItems, paymentSnapShot, { status: 'PENDING' });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error.', success: false });
  }
}

const getUserOrders = async (req, res) => {
  try {
    const user = req.user;
    const orders = await Order.find({ userId: user._id });

    if (!orders) {
      return res.status(404).json({ message: "No orders.", success: false });
    }

    return res.status(200).json({ message: 'Orders found.', data: { orders }, success: true });


  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error.', success: false });
  }
}

const getOrderById = async (req, res) => {
  try {
    const id = req.params.id
    if (Object.keys(id) == 0) {
      return res.status(404).json({ message: 'Provide an id', success: false });
    }
    if (!mongoose.isValidObjectId(req)) {
      return res.status(404).json({ message: 'Provide a valid id', success: false });
    }
    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ message: 'Order do not exists.', success: false });
    }

    return res.status(404).json({ message: 'Order found.', data: { order }, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error.', success: false });
  }
}



const getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find();
    if (!orders) {
      return res.status(404).json({ message: 'No order.', success: false });
    }

    return res.status(404).json({ message: 'All orders in the system.', data: { orders }, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error.', success: false });
  }
}

const updateOrderStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;
    if (Object.keys(id) == 0) {
      return res.status(404).json({ message: 'Provide an id', success: false });
    }
    if (!mongoose.isValidObjectId(req)) {
      return res.status(404).json({ message: 'Provide a valid id', success: false });
    }
    if (Object.keys(req.body) == 0) {
      return res.status(404).json({ message: 'a body is need for updates', success: false });
    }

    const order = await Order.findByIdAndUpdate(id, { status: status }, { returnDocument: 'after' });
    if (!order) {
      return res.status(404).json({ message: 'Order do not exists.', success: false });
    }

    return res.status(404).json({ message: 'Order updated.', data: { order }, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error.', success: false });
  }
}