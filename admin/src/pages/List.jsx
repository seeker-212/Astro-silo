import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {
  //Use State Variables
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true)

  //This Function will fetch products from the backend
  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
      setList(response.data.products);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }finally {
      setLoading(false)
    }
  };

  //This Function will Delete products from the Database
  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: {token} }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  //USE EFFECT THAT CALLS THE ---API---
  useEffect(() => {
    fetchList();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );

  return (
    <>
      <p className="mb-2">All Products</p>
      <div className="flex flex-col gap-2">
        {/* ---------- List Table Title ----------- */}
        <div
          className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 
          border border-gray-300 bg-gray-100 text-sm"
        >
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>

        {/* -------------Product List----------------- */}
        {list.map((item, index) => (
          <div
            className="grid grid-cols-[1fr_2fr_1fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr]
                items-center gap-2 py-1 px-2 border border-gray-300 text-sm"
            key={index}
          >
            <img className="w-12" src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p className="hidden md:block">{item.category}</p>
            <p>
              {currency} {item.price.toLocaleString("en-US")}
            </p>
            <p className="text-right md:text-center cursor-pointer text-lg text-red-600"
            onClick={()=>removeProduct(item._id)}>
              X
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default List;
