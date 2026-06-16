import userModel from "../Models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//Generating a token for user registration
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// -------- This Controls the User Login --------
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    // Checking if User does not Exists
    if (!user) {
      return res.json({ success: false, message: "User does not exists" });
    }

    // Checking if the user password is a match
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = createToken(user._id);
      res.json({ success: true, token });
    } else {
      res.json({ succes: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// -------- This Controls the User Registration --------
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Checking if User Already Exists or Not
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ sucess: false, message: "User Already Exists" });
    }

    // Validate User email & Strong Password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a Strong Password",
      });
    }

    //Hashing the User Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Creating New User
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();

    //Using the jwt token to sign In
    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// This will get all the available users from the Database
const getAllUsers = async (req, res) => {
  const users = await userModel.find({});
  res.json({ users });
};

//This will delete the user from the Database
//NOTE: Only admin has the right to delete user
//This will delete the user from the Database
const deleteUsers = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Prevent admin from being deleted
    if (user.email === process.env.ADMIN_EMAIL) {
      return res.json({ success: false, message: "Cannot delete admin user" });
    }

    await userModel.deleteOne({ _id: user._id });
    res.json({ success: true, message: "User Removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


// If user want to see profile
const getUserById = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id).select("-password");

    if (user) {
      res.json(user);
    } else {
      res.json({ success: false, message: "User not found" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// -------- Get Logged-in User Profile --------
const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("name email");
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};




// This Controls the Admin Login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid admin credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  loginUser,
  registerUser,
  adminLogin,
  getAllUsers,
  deleteUsers,
  getUserById,
  getUserProfile,
};
