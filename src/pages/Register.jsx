import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "STUDENT",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {

            await registerUser(formData);

            setSuccess(
                "Registration successful. You can now login."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Registration failed."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-lg">

                {/* Header */}
                <div className="text-center mb-8">

                    <p className="mt-2 text-sm text-slate-500">
                       CREATE YOUR ACCOUNT
                    </p>

                </div>

                {/* Card */}
                <div className="rounded-2xl bg-white p-8 shadow-xl">


                    {/* Success */}
                    {success && (
                        <div className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-600">
                            {success}
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Name */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Nexus Getways"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                        {/* Email */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="nexusgetways@gmail.com"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="123456"
                                required
                                minLength="6"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                        {/* Role */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Account Type
                            </label>

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >

                                <option value="STUDENT">
                                    Student
                                </option>

                                <option value="LECTURER">
                                    Lecturer
                                </option>

                            </select>

                        </div>

                        {/* Register */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account"
                            }
                        </button>

                    </form>

                    {/* Login */}
                    <div className="mt-6 text-center">

                        <p className="text-sm text-slate-500">
                            Already have an account?
                        </p>

                        <button
                            onClick={() => navigate("/login")}
                            className="mt-2 font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Back to Login
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;