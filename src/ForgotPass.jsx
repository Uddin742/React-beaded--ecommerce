import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ForgotPass = () => {
    const [step, setStep] = useState(1); // 1 = enter email, 2 = verify code, 3 = reset password
    const navigate = useNavigate();

    const handleReset = () => {
        alert("Password reset successful!");
        navigate("/"); // Redirect to main page after alert
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#FAFAFA]">
            <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-md text-center">
                {/* Heading */}
                <h1 className="text-2xl mb-2 !font-jost">
                    {step === 1 && "RECOVER PASSWORD"}
                    {step === 2 && "VERIFY CODE"}
                    {step === 3 && "RESET PASSWORD"}
                </h1>

                {/* Step 1: Enter Email */}
                {step === 1 && (
                    <>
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
                        <span className="font-medium">
                            We’ll email you a link that will let you change your password.
                        </span>
                        <button
                            onClick={() => setStep(2)}
                            className="block w-full !bg-[#00B5A5] text-white py-3 rounded-md mb-4 hover:bg-[#67C18C] transition"
                        >
                            SEND EMAIL
                        </button>
                    </>
                )}

                {/* Step 2: Verify Code */}
                {step === 2 && (
                    <>
                        <div className="text-left mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                VERIFICATION CODE
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="Enter the code sent to your email"
                            />
                        </div>
                        <button
                            onClick={() => setStep(3)}
                            className="block w-full !bg-[#00B5A5] text-white py-3 rounded-md mb-4 hover:bg-[#67C18C] transition"
                        >
                            VERIFY
                        </button>
                    </>
                )}

                {/* Step 3: Reset Password */}
                {step === 3 && (
                    <>
                        <div className="text-left mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                NEW PASSWORD
                            </label>
                            <input
                                type="password"
                                className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="Enter new password"
                            />
                        </div>
                        <div className="text-left mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                CONFIRM PASSWORD
                            </label>
                            <input
                                type="password"
                                className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="Confirm new password"
                            />
                        </div>
                        <button
                            onClick={handleReset}
                            className="block w-full !bg-[#00B5A5] text-white py-3 rounded-md mb-4 hover:bg-[#67C18C] transition"
                        >
                            RESET PASSWORD
                        </button>
                    </>
                )}

                {/* Bottom Divider */}
                <div className="w-full h-px bg-gray-300 mb-6"></div>

                {/* Sign Up */}
                <p className="text-black">
                    DON'T HAVE AN ACCOUNT?{" "}
                    <Link
                        to="/signup"
                        className="text-[#00B5A5] font-semibold hover:underline"
                    >
                        SIGN UP
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPass;
