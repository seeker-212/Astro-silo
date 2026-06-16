import express from "express";
import {
  addProduct,
  removeProduct,
  listProducts,
  singleProduct,
  addReviews,
  fetchTopReview,
} from "../Controllers/productController.js";
import upload from "../Middlewares/multer.js";
import adminAuth from "../Middlewares/adminAuth.js";
import authUser from "../Middlewares/auth.js";
import authReview from "../Middlewares/authReview.js";

const productRouter = express.Router();

//Admin Controls
productRouter.post(
  "/add",
  adminAuth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProduct
);
productRouter.post("/remove", adminAuth, removeProduct);
productRouter.post("/single", singleProduct);
productRouter.get("/list", listProducts);


productRouter.get('/top', authUser, fetchTopReview)
productRouter.post("/:id/reviews", authReview, addReviews);

export default productRouter;
