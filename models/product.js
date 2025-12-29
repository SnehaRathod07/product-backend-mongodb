const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    inStock: { type: Boolean, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref:'Users'}
})

module.exports = mongoose.model('products', productSchema)