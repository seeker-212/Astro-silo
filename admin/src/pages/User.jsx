import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App";

const User = ({ token }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/user/customers`,
          {
            headers: { token},
          }
        );
        setUsers(data.users || []);
      } catch (error) {
        console.error(
          "Error fetching users:",
          error.response?.data || error.message
        );
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  // Delete user handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const { data } = await axios.delete(`${backendUrl}/api/user/${id}`, {
        headers: { token},
      });

      if (data.success) {
        toast.success("User deleted successfully");
        setUsers(users.filter((u) => u._id !== id));
      } else {
        toast.error(data.message || "Failed to delete user");
      }
    } catch (error) {
      console.error(
        "Error deleting user:",
        error.response?.data || error.message
      );
      toast.error("Failed to delete user");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );

  return (
    <>
      <p className="mb-2 font-semibold">All Users</p>
      <div className="flex flex-col gap-2">
        {/* ---------- List Table Title ----------- */}
        <div
          className="hidden md:grid grid-cols-[2fr_3fr_1fr] items-center py-1 px-2 
             border border-gray-300 bg-gray-100 text-sm font-medium"
        >
          <b>Name</b>
          <b>Email</b>
          <b className="text-center">Action</b>
        </div>

        {/* ---------- User List ----------- */}
        {users.length === 0 ? (
          <p className="text-gray-500 text-sm">No users found</p>
        ) : (
          users.map((u) => (
            <div
              key={u._id}
              className="grid grid-cols-[1fr_1fr_1fr] md:grid-cols-[2fr_3fr_1fr]
                   items-center gap-2 py-1 px-2 border border-gray-300 text-sm"
            >
              <p>{u.name}</p>
              <p>{u.email}</p>
              <p className="text-right md:text-center">
                {u.email === import.meta.env.VITE_ADMIN_EMAIL ? (
                  <span className="text-gray-400">Protected</span>
                ) : (
                  <span
                    className="cursor-pointer text-lg text-red-600"
                    onClick={() => handleDelete(u._id)}
                  >
                    X
                  </span>
                )}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default User;
