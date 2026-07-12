import mongoose, {Schema} from 'mongoose';

const paymentSchema = new Schema({
    userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         required: true,
    },  orderId: {
          type:mongoose.Schema.type.ObjectId,
          ref: 'Order',
          required: 'true'
    },currency: {
        type: String,
        required: true,
        default: 'USD',
        uppercase: true
    }, amount: {
        type: mongoose.Schema.Types.Decimal128,
        require: true, 
        
    }, method: {
          type: String,
          required: true
    },status: {
        type: String,
        enum: ['pending', 'failed', 'success'],
        default: 'pending',
        trim: true
    }, // Stripe's unique identifier for this checkout flow (starts with pi_...)
    stripePaymentIntentId: {
        type: String,
        required: true,
        unique: true 
    },
    // Stripe's unique receipt/charge identifier (starts with ch_...)
    stripeChargeId: {
        type: String
    },
}, {timestamps: true}); 

export const Payment  = mongoose.model('Payment', productSchema);
