import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";

const Login = () => {
  //Use State Variables
  const [currentState, setCurrentState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Object destructuring from shopContext
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  //Submit Handler Function
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      //Calling the backend Api for user registration
      if (currentState === "Sign Up") {
        const response = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        // This will generate a token once the registration is done
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success('Welcome To Astro-Silo')
        } else {
          toast.error(response.data.message);
        }
        //Calling the backend Api for user Login
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        // This will use the avaliable token and Login
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success('Logged in Successfully')
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  //Once your credidentials are correct this will log u in and redirect you to the home page
  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4
    text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "Sign In" ? (
        ""
      ) : (
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Name"
          className="w-full px-3 py-2 border border-gray-800"
          required
        />
      )}

      <input
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email"
        placeholder="Email"
        className="w-full px-3 py-2 border border-gray-800"
        required
      />

      <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="password"
        placeholder="Password"
        className="w-full px-3 py-2 border border-gray-800"
        required
      />

      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot Your Password</p>
        {currentState === "Sign In" ? (
          <p
            onClick={() => setCurrentState("Sign Up")}
            className="cursor-pointer text-[#E5B80B]"
          >
            Create account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Sign In")}
            className="cursor-pointer text-[#E5B80B]"
          >
            Sign In Here
          </p>
        )}
      </div>
      <button
        className="bg-black text-white font-light px-8 py-2 mt-4 w-full flex items-center justify-center gap-2
    active:bg-gray-800 cursor-pointer disabled:opacity-70"
        disabled={loading} // disable button while loading
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" />
            {currentState === "Sign In"
              ? "Logging in..."
              : "Creating account..."}
          </>
        ) : currentState === "Sign In" ? (
          "Login"
        ) : (
          "Create Account"
        )}
      </button>
    </form>
  );
};

export default Login;
