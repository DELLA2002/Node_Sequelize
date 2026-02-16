const path = require('path');

const express = require('express');

const productsController = require('../controllers/products');

const router = express.Router();

router.get('/' , productsController.getHome);

router.get('/products' , productsController.getProducts);

router.get('/checkout' , productsController.getCheckout);

router.get('/orders' , productsController.getOrder);

router.get('/product/:productId' , productsController.getProduct);

router.post('/cart', productsController.postCard);

router.post('/delete-cart-item' , productsController.postDeleteCartItem);

router.post('/create-order' , productsController.postOrder);

router.get('/cart' , productsController.getCart);

module.exports = router;