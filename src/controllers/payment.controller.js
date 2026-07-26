import Stripe from "stripe";
import app from "../app.js"

const stripe = Stripe(`${process.env.STRIPE_API_KEY}`);

app.post('/create-checkout-session', async (req, res) => {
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
});
