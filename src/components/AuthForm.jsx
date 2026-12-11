import { useState } from "react"

const AuthForm = () => {

    const [isLogin, setIsLogin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isLogin) {
            console.log("Logging in with:", {
                email: formData.email,
                password: formData.password,
            });
        } else {
            console.log("Signing up with:", formData);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    const toggleMode = () => {
        setIsLogin(prev => !prev);
        setFormData({ email: "", password: "" });
    }

    return (
        // TODO: Add Navbar here
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">

                    <h1 className="text-2xl font-bold text-gray-900">
                        {
                            isLogin ? "Welcome Back" : "Create an account"
                        }
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        {
                            isLogin ? "Enter your details to sign in" : "Sign up to get started"
                        }
                    </p>

                </div>

                <div>
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.userEmail}
                            onChange={handleChange}
                            placeholder="Enter your email ID here.."
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />

                        <div>
                            <div className="flex items-center justify-between mb-1 mt-2">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Password
                                </label>
                                {isLogin && (
                                    <a
                                        href="#forgot"
                                        className="text-xs font-medium text-blue-600 hover:underline"
                                    >
                                        Forgot password?
                                    </a>
                                )}
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-14"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute inset-y-0 right-3 flex items-center text-xs font-medium text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition duration-150 cursor-pointer text-sm"
                        >
                            {isLogin ? "Sign In" : "Sign Up"}
                        </button>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-6">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                            {isLogin ? "Sign up" : "Sign in"}
                        </button>
                    </p>
                </div>
            </div >
        </div>
    )
}

export default AuthForm