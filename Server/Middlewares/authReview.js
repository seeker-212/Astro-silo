import jwt from "jsonwebtoken";
import userModel from "../Models/userModel.js";

const authReview = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.token;
    //Making sure the authentification header is correct
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please login!",
      });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user and only store id and name
    const user = await userModel.findById(decoded.id).select("name");
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user; // { _id, name }
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authReview;
