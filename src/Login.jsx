import React from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-[#FAFAFA]">
            <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-md text-center">
                {/* Heading */}
                <h1 className="text-2xl  mb-2 !font-jost">SIGN IN</h1>

                {/* Connect with */}
                <p className="text-gray-600 mb-4">CONNECT WITH</p>
                <button className="flex items-center justify-center gap-2 w-full py-3 !border rounded-md hover:bg-gray-100 transition">
                    <FcGoogle className="text-2xl" />
                    <span className="font-medium">Continue with Google</span>
                </button>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-grow h-px bg-gray-300"></div>
                    <span className="px-3 text-gray-500 text-sm">OR</span>
                    <div className="flex-grow h-px bg-gray-300"></div>
                </div>

                {/* Email */}
                <div className="text-left mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        EMAIL
                    </label>
                    <input
                        type="email"
                        className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Enter your email"
                    />
                </div>

                {/* Password */}
                <div className="text-left mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        PASSWORD
                    </label>
                    <input
                        type="password"
                        className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Enter your password"
                    />
                </div>

                {/* Sign In button */}
                <Link
                    to="/profile" // placeholder, change later
                    className="block w-full bg-[#00B5A5] text-white py-3 rounded-md mb-4 hover:bg-[#67C18C] transition"
                >
                    Sign In
                </Link>

                {/* Forgot Password */}
                <Link
                    to="/forgot-password" // placeholder
                    className="block w-full border py-3 rounded-md mb-6 text-gray-700 hover:bg-gray-100 transition"
                >
                    Forgot Password?
                </Link>

                {/* Bottom Divider */}
                <div className="w-full h-px bg-gray-300 mb-6"></div>

                {/* Sign Up */}
                <p className="text-black">
                    DON'T HAVE AN ACCOUNT?{" "}
                    <Link to="/signup" className="text-[#00B5A5] font-semibold hover:underline">
                        SIGN UP
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
