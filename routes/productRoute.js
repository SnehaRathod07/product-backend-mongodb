const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const { authenticate, authorize } = require('../controllers/middleware')

router.post('/add-product', authenticate,authorize('user') ,productController.addProduct)

router.get('/get-products', authenticate,productController.getProducts)

router.put('/update-product/:id', authenticate,authorize('user'),productController.updateProduct)

router.delete('/delete-product/:id', authenticate,authorize('user'),productController.deleteProduct)

module.exports = router