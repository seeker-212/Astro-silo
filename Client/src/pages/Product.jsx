import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/frontend_assets/assets";
import RelatedProduct from "../components/RelatedProduct";
import axios from "axios";
import { toast } from "react-toastify";

const Product = () => {
  //Destructuring
  const { productId } = useParams();
  const { products, currency, addToCart, token, backendUrl, navigate } =
    useContext(ShopContext);

  //UseState Variables
  const [productData, setProductData] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  // review form state
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  //ASYNC function
  const fetchProductData = async () => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/product/single`, {
        productId,
      });
      if (data.success) {
        setProductData(data.product);
        setImage(data.product.image[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //useEffect
  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  // submit new review
  const submitReview = async (e) => {
    e.preventDefault();
    if (!rating || !comment) return;

    try {
      setLoading(true);
      const { data } = await axios.post(
        `${backendUrl}/api/product/${productId}/reviews`,
        { rating, comment },
        { headers: { token } } // your token from context
      );

      if (data.success) {
        // reset form
        setRating("");
        setComment("");
        setLoading(false);

        // fetch updated product data including new reviews
        const { data: updatedData } = await axios.post(
          `${backendUrl}/api/product/single`,
          { productId }
        );

        if (updatedData.success) {
          setProductData(updatedData.product);
          setActiveTab("reviews"); // switch to reviews tab automatically
        }
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // convert number → stars
  const renderStars = (value) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <img
            key={i}
            src={i < value ? assets.star_icon : assets.star_dull_icon}
            alt="star"
            className="w-4 h-4"
          />
        ))}
      </div>
    );
  };

  //This will handle if the user is not logged in
  //Then User can't add a review
  const handleAddReviewClick = () => {
    if (!token) {
      toast.error("Login to add reviews");
      navigate('/login')
      return;
    }
    setActiveTab('addreview')
  }

  return productData ? (
    <div className="border-t-2 border-gray-300 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Images*/}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div
            className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal
          sm:w-[18.7%] w-full"
          >
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                key={index}
                src={item}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} alt="" className="w-full h-auto" />
          </div>
        </div>
        {/* Product Information */}
        <div className="flex-1 ">
          <h1 className="font-medium text-2xl mt-2 ">{productData.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            {renderStars(productData.rating)}
            <p className="text-sm text-gray-600">
              ({productData.numReviews} reviews)
            </p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}{" "}
            {productData.price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`py-2 px-4 bg-gray-100 ${
                    item === size ? "border-[#E5B80B] border-1" : ""
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => addToCart(productData._id, size)}
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700"
          >
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray--500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Cash on delivery is available</p>
            <p>Easy return and Exchange Policy within 3 days</p>
          </div>
        </div>
      </div>

      {/* Description and Review Section */}
      <div className="mt-20">
        <div className="flex">
          <button
            onClick={() => setActiveTab("description")}
            className={`border border-gray-300 px-5 py-3 text-sm ${
              activeTab === "description" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`border border-gray-300 px-5 py-3 text-sm ${
              activeTab === "reviews" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Reviews ({productData.numReviews})
          </button>
          <button
            onClick={handleAddReviewClick}
            className={`border border-gray-300 px-5 py-3 text-sm ${
              activeTab === "addreview" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Add a review
          </button>
        </div>

        <div className="mt-4 border border-gray-300 px-6 py-4 text-sm text-gray-600">
          {activeTab === "description" && (
            <p>
              {" "}
              Astro Silo redefines luxury with timeless t-shirts crafted for
              elegance and comfort. Made from premium fabrics, each piece is
              designed with meticulous detail, offering a sophisticated look and
              effortless wear. Perfect for elevating casual moments, it blends
              modern minimalism with refined charm, making it a staple in every
              wardrobe.{" "}
            </p>
          )}

          {activeTab === "reviews" && (
            <div>
              <h3 className="font-semibold mb-4">Customer Reviews</h3>
              {productData.reviews.length === 0 ? (
                <p>No reviews yet</p>
              ) : (
                productData.reviews.map((review, i) => (
                  <div key={i} className="border-b py-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{review.name}</span>
                      {renderStars(review.rating)}
                    </div>
                    <p>{review.comment}</p>
                    <span className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      {new Date(review.createdAt).toLocaleTimeString("en-GB", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "addreview" && (
            <div>
              {token ? (
                <form onSubmit={submitReview}>
                  <div className="my-2">
                    <label htmlFor="rating" className="block mb-2">
                      Ratings
                    </label>
                    <select
                      id="rating"
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                      required
                      className="p-2 border rounded-lg w-full md:w-[20rem] bg-gray-100 text-black"
                    >
                      <option value="">Select rating</option>
                      <option value="1">Poor</option>
                      <option value="2">Fair</option>
                      <option value="3">Good</option>
                      <option value="4">Very Good</option>
                      <option value="5">Excellent</option>
                    </select>
                  </div>

                  <div className="my-2">
                    <label htmlFor="comment" className="block mb-2">
                      Comment
                    </label>
                    <textarea
                      id="comment"
                      rows="3"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                      className="p-2 border rounded-lg w-full md:w-[20rem] bg-gray-100 text-black"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-black text-white py-2 px-4 rounded-lg"
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </form>
              ) : (
                <p>
                  Please{" "}
                  <Link to="/login">
                    <span className="hover:underline">Sign in</span>
                  </Link>{" "}
                  to write a review
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* display Related Product Here */}
      <RelatedProduct
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
