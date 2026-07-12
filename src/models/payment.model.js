import mongoose, {Schema} from 'mongoose';

const paymentSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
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
    }
}, {timestamps: true}); 

export const Payment  = mongoose.model('Payment', productSchema);
