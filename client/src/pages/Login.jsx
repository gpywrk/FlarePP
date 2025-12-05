// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { login } from "../redux/reducers/userSlice"
// import "./../css/LoginSignup.css";
// import OAuth from "../Auth/OAuth";

// export default function Login() {
//     const [formData, setFormData] = useState({ role: "creator" });
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.id]: e.target.value,
//         });
//     };

//     function handleRoleChange(role) {
//         console.log(formData);
//         setFormData((prev) => ({ ...prev, role }));
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         console.log(formData);

//         if (!formData.email || !formData.password) {
//             setError("Fill all the fields");
//             return;
//         }

//         try {
//             setLoading(true);

//             const res = await fetch("http://localhost:3000/api/auth/login", {
//                 method: "POST",
//                 credentials: "include",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(formData),
//             });

//             const data = await res.json();

//             if (data.success === false) {
//                 setError(data.message);
//                 return;
//             }
//             console.log(data)
//             dispatch(login({
//                 user: data.user,
//                 role: data.user.role
//             }))
//             // document.cookie = `accessToken=${data.token}; path=/; Secure; SameSite=Strict`;
//             navigate("/");
//         } catch (e) {
//             setError("error while calling backend");
//         }
//         finally {
//             setLoading(false)
//         }
//     };

//     return (
//         <div className="flex items-center justify-center h-screen gap-12">
//             {/* Form Section */}
//             <div className="shadow-lg w-full max-w-xl p-10 rounded-lg">
//                 <div className="mb-7">
//                     <h1 className="text-3xl text-center font-bold my-7 uppercase">sign in</h1>

//                     {/* Horizontal Toggle */}
//                     <div className="relative w-full h-12 bg-gray-200 rounded-full flex items-center">
//                         <div className={`absolute top-0 bottom-0 w-1/2 bg-blue-500 rounded-full transform transition-transform ${formData.role === "creator" ? "translate-x-0" : "translate-x-full"}`}></div>
//                         <div className="flex justify-between w-full z-10">
//                             <button className={`w-1/2 text-center py-2 font-medium ${formData.role === "creator" ? "text-white" : "text-gray-600"}`}
//                                 onClick={() => handleRoleChange("creator")}>
//                                 Creator
//                             </button>
//                             <button className={`w-1/2 text-center py-2 font-medium ${formData.role === "editor" ? "text-white" : "text-gray-600"}`} onClick={() => handleRoleChange("editor")}>
//                                 Editor
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//                 {formData.role == "editor" && <form onSubmit={handleSubmit} className="flex flex-col">
//                     <label>Email:</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your Email here"
//                         id="email"
//                         onChange={handleChange}
//                         className="border p-3 rounded-lg mb-7"
//                     />

//                     <label>Password:</label>
//                     <input
//                         type="password"
//                         placeholder="Password"
//                         id="password"
//                         onChange={handleChange}
//                         className="border p-3 rounded-lg mb-7"
//                     />

//                     <button
//                         type="submit"
//                         className="bg-gradient-to-r from-blue-500 to-pink-500 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-80 mb-7 animate-gradient-bg"
//                         disabled={loading}
//                     >
//                         {loading ? "Signing In..." : "Sign In"}
//                     </button>

//                 </form>}

//                 <div className="flex items-center justify-center"><OAuth role={formData.role} /></div>


//                 {error && <p className="text-red-500">{error}</p>}

//                 <div className="flex justify-center gap-2">
//                     <p className="text-center">Don't have an account?</p>
//                     <Link to="/signup" className="text-blue-500 hover:underline">Sign Up</Link>
//                 </div>

//             </div>

//             {/* Image Section (Hidden on small screens) */}
//             <div className=" hidden md:block">
//                 <img
//                     src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/authentication/illustration.svg"
//                     alt="Illustration"
//                 />
//             </div>

//         </div>
//     );
// }


import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
    Check, X, EyeOff, Eye, Loader2, Mail, Lock,
    UserCheck, UserCog, AlertCircle
} from "lucide-react";
import { login } from "../redux/reducers/userSlice"
import "./../css/LoginSignup.css";
import OAuth from "../Auth/OAuth";

// Main Login Component
export default function LoginDemo() {
    const [formData, setFormData] = useState({ role: "creator", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [fieldStatus, setFieldStatus] = useState({
        email: { valid: null, message: "" },
        password: { valid: null, message: "" }
    });
    const [successAnimation, setSuccessAnimation] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();  

    // Clear error when form data changes
    useEffect(() => {
        if (error) setError(null);
    }, [formData]);

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;

        setFormData({
            ...formData,
            [id]: value,
        });

        // Validate fields in real-time
        if (id === "email") {
            if (!value) {
                setFieldStatus(prev => ({
                    ...prev,
                    email: { valid: null, message: "" }
                }));
            } else if (!validateEmail(value)) {
                setFieldStatus(prev => ({
                    ...prev,
                    email: { valid: false, message: "Please enter a valid email" }
                }));
            } else {
                setFieldStatus(prev => ({
                    ...prev,
                    email: { valid: true, message: "" }
                }));
            }
        }

        if (id === "password") {
            if (!value) {
                setFieldStatus(prev => ({
                    ...prev,
                    password: { valid: null, message: "" }
                }));
            } else if (value.length < 6) {
                setFieldStatus(prev => ({
                    ...prev,
                    password: { valid: false, message: "Password should be at least 6 characters" }
                }));
            } else {
                setFieldStatus(prev => ({
                    ...prev,
                    password: { valid: true, message: "" }
                }));
            }
        }
    };

    function handleRoleChange(role) {
        setFormData((prev) => ({ ...prev, role }));
        setError(null); // Clear errors on role change
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setError("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.success === false) {
                setError(data.message);
                setLoading(false);
                return;
            }

            // Show success animation before redirecting
            setSuccessAnimation(true);

            setTimeout(() => {
                dispatch(login({
                    user: data.user,
                    role: data.user.role
                }));
                navigate("/");
            }, 1000);

        } catch (e) {
            setError("Error connecting to server. Please try again.");
            setLoading(false);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };
    
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-xl">
                {/* Form Side */}
                <div className="bg-white w-full md:w-1/2 p-8 relative">
                    {/* Success Animation Overlay */}
                    {successAnimation && (
                        <div className="absolute inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center z-10">
                            <div className="rounded-full bg-green-100 p-3 mb-4">
                                <Check className="text-green-500 w-8 h-8" />
                            </div>
                            <p className="text-lg font-medium text-green-700">Login Successful!</p>
                            <p className="text-sm text-gray-500">Redirecting you...</p>
                        </div>
                    )}

                    <div className="mb-8">
                        <h1 className="text-3xl text-center font-bold mb-2">Welcome Back</h1>
                        <p className="text-center text-gray-500">Sign in to continue to your account</p>
                    </div>

                    {/* Role Toggle */}
                    <div className="relative w-full h-12 bg-gray-100 rounded-full flex items-center mb-8 shadow-inner">
                        <div
                            className={`absolute top-1 bottom-1 w-1/2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transform transition-transform duration-300 ease-in-out ${formData.role === "creator" ? "translate-x-0" : "translate-x-full"
                                }`}
                        ></div>
                        <div className="flex justify-between w-full z-10">
                            <button
                                className={`w-1/2 flex items-center justify-center gap-2 text-center py-2 font-medium transition-colors duration-300 ${formData.role === "creator" ? "text-white" : "text-gray-600 hover:text-gray-800"
                                    }`}
                                onClick={() => handleRoleChange("creator")}
                                type="button"
                            >
                                <UserCheck className="w-4 h-4" />
                                <span>Creator</span>
                            </button>
                            <button
                                className={`w-1/2 flex items-center justify-center gap-2 text-center py-2 font-medium transition-colors duration-300 ${formData.role === "editor" ? "text-white" : "text-gray-600 hover:text-gray-800"
                                    }`}
                                onClick={() => handleRoleChange("editor")}
                                type="button"
                            >
                                <UserCog className="w-4 h-4" />
                                <span>Editor</span>
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="flex flex-col space-y-5">
                        {/* Email Input */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                                <Mail className="w-4 h-4" />
                                Email Address
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="your.email@example.com"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full border p-3 pl-4 rounded-lg focus:ring-2 focus:outline-none transition-all duration-200 ${fieldStatus.email.valid === true
                                            ? "border-green-400 focus:ring-green-200"
                                            : fieldStatus.email.valid === false
                                                ? "border-red-400 focus:ring-red-200"
                                                : "border-gray-300 focus:ring-blue-200"
                                        }`}
                                />
                                {fieldStatus.email.valid !== null && (
                                    <span className="absolute right-3 top-3">
                                        {fieldStatus.email.valid ? (
                                            <Check className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <X className="w-5 h-5 text-red-500" />
                                        )}
                                    </span>
                                )}
                            </div>
                            {fieldStatus.email.message && (
                                <p className="text-xs text-red-500 mt-1">{fieldStatus.email.message}</p>
                            )}
                        </div>

                        {/* Password Input */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                                <Lock className="w-4 h-4" />
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    id="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`w-full border p-3 pl-4 rounded-lg pr-10 focus:ring-2 focus:outline-none transition-all duration-200 ${fieldStatus.password.valid === true
                                            ? "border-green-400 focus:ring-green-200"
                                            : fieldStatus.password.valid === false
                                                ? "border-red-400 focus:ring-red-200"
                                                : "border-gray-300 focus:ring-blue-200"
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            {fieldStatus.password.message && (
                                <p className="text-xs text-red-500 mt-1">{fieldStatus.password.message}</p>
                            )}
                        </div>

                        {/* Forgot password link */}
                        <div className="flex justify-end">
                            <button
                                type="button"
                                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                                onClick={() => console.log("Forgot password clicked")}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="bg-red-50 p-3 rounded-lg flex items-start gap-2 text-red-800 text-sm">
                                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 rounded-lg font-medium 
                hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-300
                disabled:opacity-80 transform active:scale-95 transition-all duration-200"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Authenticating...</span>
                                </span>
                            ) : (
                                "Sign In"
                            )}
                        </button>

                        {/* OAuth component integration */}
                        <div className="relative flex items-center justify-center my-2">
                            <div className="border-t border-gray-300 absolute w-full"></div>
                            <div className="bg-white px-4 relative text-sm text-gray-500">Or continue with</div>
                        </div>

                        <div className="flex items-center justify-center">
                            <OAuth role={formData.role} />
                        </div>
                    </div>

                    {/* Sign up link */}
                    <div className="flex justify-center gap-1 mt-8 text-sm">
                        <Link to="signup">
                        <p className="text-gray-600">Don't have an account?</p>
                        </Link>
                        <button
                            type="button"
                            className="text-blue-600 font-medium hover:underline"
                            onClick={() => console.log("Create account clicked")}
                        >
                            Create an account
                        </button>
                    </div>
                </div>

                {/* Image Side */}
                <div className="hidden md:block md:w-1/2 bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex flex-col justify-center items-center">
                    <div className="mb-8">
                        <img
                            src="https://photopxl.com/pxl-content/uploads/2021/10/Banner-1.jpg"
                            alt="Login Illustration"
                            className="w-full max-w-md transform transition-all duration-1000 hover:scale-105 rounded-2xl"
                        />
                    </div>
                    <div className="text-center space-y-3">
                        <h2 className="text-2xl font-bold text-gray-800">Unlock Your Creative Potential</h2>
                        <p className="text-gray-600 max-w-sm">Access your workspace and start creating amazing content today.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}