import { Router } from "express";
import * as ProductController from "../../controllers/ProductController";
import { authenticateJWT } from "../../middleware/authMiddleware";

const router = Router();

router.get("/", ProductController.getProducts);
router.get("/:id", ProductController.getProductById);
router.post("/", authenticateJWT, ProductController.createProduct);
router.put("/:id", authenticateJWT, ProductController.updateProduct);
router.delete("/:id", authenticateJWT, ProductController.deleteProduct);

export default router;
