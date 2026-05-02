const express = require("express");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getOutOfStock,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/out-of-stock", getOutOfStock);

router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
