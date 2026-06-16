import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/frontend_assets/assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  //Object Destructuring
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  //Use state Variables
  const [method, setMethod] = useState("cod");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChageHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((data) => ({ ...data, [name]: value }));
  };

  //Form Submit Handler
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
        email: formData.email
      };
      //This will allow the different payment method
      switch (method) {
        //API calls on cash on delivery
        case "cod":
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            { headers: { token } }
          );
          console.log(response.data);
          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        case "paystack":
          const responsePaystack = await axios.post(
            backendUrl + "/api/order/paystack",
            orderData,
            { headers: { token } }
          );
          if (responsePaystack.data.success) {
            window.location.href = responsePaystack.data.url; // redirect to PayStack
          } else {
            toast.error(responsePaystack.data.message);
          }
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-4 sm:pt-14 min-h-[80vh] 
    border-t "
    >
      {/* --------- LEFT SIDE ----------- */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={`DELIVERY`} text2={`INFORMATION`} />
        </div>

        <div className="flex gap-3">
          {/* --------- Name Input ----------- */}
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="First Name"
            onChange={onChageHandler}
            name="firstName"
            value={formData.firstName}
            required
          />

          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="Last Name"
            onChange={onChageHandler}
            name="lastName"
            value={formData.lastName}
            required
          />
        </div>
        {/* ----------- Delivery Input ---------------- */}
        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="email"
          placeholder="Email Address"
          onChange={onChageHandler}
          name="email"
          value={formData.email}
          required
        />

        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Street"
          onChange={onChageHandler}
          name="street"
          value={formData.street}
          required
        />

        <div className="flex gap-3">
          {/* --------- City and State input ----------- */}
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="City"
            onChange={onChageHandler}
            name="city"
            value={formData.city}
            required
          />

          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="State"
            onChange={onChageHandler}
            name="state"
            value={formData.state}
            required
          />
        </div>

        <div className="flex gap-3">
          {/* --------- Zip Code and Country input ----------- */}
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="number"
            placeholder="ZipCode"
            onChange={onChageHandler}
            name="zipcode"
            value={formData.zipcode}
            required
          />

          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="Country"
            onChange={onChageHandler}
            name="country"
            value={formData.country}
            required
          />
        </div>
        {/* ------------ phone Number ------------------ */}

        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number"
          placeholder="Phone"
          onChange={onChageHandler}
          name="phone"
          value={formData.phone}
          required
        />
      </div>

      {/* ----------------- Right Section ------------------ */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title text1={`PAYMENT`} text2={`METHOD`} />
          {/* -----------Payment Method------------- */}
          <div className="flex flex-col lg:flex-row gap-3">
            {/* ----------PAYSTACK PAYMENT---------- */}
            <div
              onClick={() => setMethod("paystack")}
              className="flex items-center gap-3 border border-gray-100 p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-gray-500 rounded-full ${
                  method === "paystack" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-5 mx-4" src={assets.paystack_logo} alt="" />
            </div>

            {/* ----------CASH ON DELIVERY---------- */}
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border border-gray-100 p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-gray-500 rounded-full ${
                  method === "cod" ? "bg-green-400" : ""
                }`}
              ></p>
              <p className="text-gray-500 text-sm font-medium mx-4">
                CASH ON DELIVERY
              </p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button
              type="submit"
              className="bg-black text-white px-16 py-3 text-sm
            cursor-pointer active:bg-gray-700"
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
