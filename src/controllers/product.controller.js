import mongoose from "mongoose";
import { Product } from "../models/product.model.js";

/*## product.controller.js
Handles the product catalog, inventory management, and public browsing.

* getProducts: Fetches all products with filtering, searching, and pagination.
* getProductById: Retrieves detailed information for a single product.
* createProduct: (Admin only) Adds a new product to the catalog.
* updateProduct: (Admin only) Edits product details or updates inventory stock levels.
* deleteProduct: (Admin only) Permanently removes a product from the database.
* createProductReview: Allows authenticated users to leave a rating and comment. 
 */

const createProduct = async (req, res) => {
    try {
        const { name, description, price , quantity, image, category, sku} = req.body;
        if (!name || !description || !price || !quantity, image) {
            return res.status(404).json({ message: "all fields are required are required." });
        }

        const product = await Product.create({ name, description, price , quantity, image, category, sku });

        return res.status(200).json({ message: 'Product successfully created.', data: { product }});

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error.' })
    }
}

const updateProduct = async (req, res) => {
    try {

        if (Object.keys(req.params) == 0) {
            return res.status(404).json({ message: "No id provided." });
        }
        if (Object.keys(req.body) == 0) {
            return res.status(404).json({ message: "Your update body is empty." });
        }
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format." });
        }

        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });

        if (!updated) {
            return res.status(404).json({ message: "Product do not exist." })
        }

        return res.status(200).json({ message: 'Product successfully updated.', data: { updated } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

const deleteProduct = async (req, res) => {
    try {

        if (Object.keys(req.params) == 0) {
            return res.status(404).json({ message: "No id provided." });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format." });
        }

        const deleted = await Product.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Product do not exists." })
        }

        return res.status(200).json({ message: 'Product successfully deleted.', data: { deleted } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

const getProductById = async (req, res) => {
    try {

        if (Object.keys(req.params) == 0) {
            return res.status(404).json({ message: "No id provided." });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format." });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product do not exists." })
        }

        return res.status(200).json({ message: 'Product successfully found.', data: { product } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

const listProducts = async (req, res) => {
    try {
        const products = await Product.find();
        if (!products) {
            return res.status(404).json({ message: "No product." });
        }

        return res.status(200).json({ message: 'Found all products in store.', data: { products } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}




export {
    listProducts, updateProduct, createProduct, deleteProduct, getProductById
}