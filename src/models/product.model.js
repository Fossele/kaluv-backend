

import mongoose, {Schema} from 'mongoose';

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    }, 
    description: {
        type: String,
        required: true,
        trim: true
    }, price: {
        type: Number,
        require: true,      
    }, quantity: {
        type: Number,
        required: true
    }, image: {
        type: String,
        default:"hello"
    }, category: {
        type: String,
    }, sku:{
        type: String,
        default: 'none'
    }
}, {timestamps: true}); 

export const Product = mongoose.model('Product', productSchema);

/*
 formData.append("title", title)
        formData.append("description", description)
        formData.append("price", price)
        formData.append("compareAtPrice", compareAtPrice)
        formData.append("category", category)
        formData.append("stock", stock)
        formData.append("sku", sku)

        if (file) formData.append("image", file)
*/