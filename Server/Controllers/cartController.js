import userModel from "../Models/userModel.js";

//  -------- add products to user cart --------
const addToCart = async (req, res) => {
  try {
    const { itemId, size } = req.body; // no need for userId in body
    const userData = await userModel.findById(req.userId);
    let cartData = userData.cartData;

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    await userModel.findByIdAndUpdate(req.userId, { cartData });

    res.json({ success: true, message: "Item added to cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//  -------- Update user cart --------
const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;
    const userData = await userModel.findById(req.userId);
    let cartData = userData.cartData;

    cartData[itemId][size] = quantity;
    await userModel.findByIdAndUpdate(req.userId, { cartData });

    res.json({ success: true, message: "Item Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//  -------- get user cart data --------
const getUserCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.userId);
    let cartData = userData.cartData;

    res.json({ success: true, cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
