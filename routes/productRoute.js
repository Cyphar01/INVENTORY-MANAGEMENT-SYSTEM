const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');


const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// router.use(protect);

// Create & Get all products
router.route('/')
    .post("/products",productController.createProduct)
    .get("/products", productController.getProducts);

// Get, Update, Delete single product
router.route('/:id')
    .get("/products/:id", productController.getProductById)
    .put("/products/:id", productController.updateProduct)
    .delete("/products/:id", productController.deleteProduct);

module.exports = router;