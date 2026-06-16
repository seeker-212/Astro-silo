import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Loader2, Mail } from "lucide-react";
import { ShopContext } from "../context/ShopContext";

const Profile = () => {
  const { backendUrl, setToken, setCartItems, navigate } =
    useContext(ShopContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("No token found, please log in");
          navigate("/login");
          return;
        }

        const res = await axios.get(`${backendUrl}/api/user/profile`, {
          headers: { token },
        });

        if (res.data.success) {
          setUser(res.data.user);
        } else {
          toast.error(res.data.message || "Failed to fetch profile");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [backendUrl, navigate]);

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 p-6">
      {loading ? (
        <div className="flex flex-col items-center">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
          <p className="mt-2 text-gray-600">Loading profile...</p>
        </div>
      ) : user ? (
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
          <div className="flex justify-center">
            <div className="h-24 w-24 rounded-full bg-black flex items-center justify-center">
              <h1 className="text-3xl text-center text-white">
                {user.name.charAt(0).toUpperCase()}
              </h1>
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-gray-800">{user.name}</h2>
          <p className="flex items-center justify-center gap-2 mt-2 text-gray-600">
            <Mail className="h-4 w-4 text-gray-400" />
            {user.email}
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={logout}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg shadow hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-600">No profile data available</p>
      )}
    </div>
  );
};

export default Profile;
