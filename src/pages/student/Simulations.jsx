import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPracticals } from "../../services/practicalService";
import { useAuth } from "../../context/AuthContext";

function Simulations() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [practicals, setPracticals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadPracticals = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getPracticals();

                // Only show active practicals to students
                const activePracticals = data.filter(
                    (practical) => practical.active === true
                );

                setPracticals(activePracticals);
            } catch (err) {
                console.error("Failed to load practicals:", err);

                if (err.response?.status === 401) {
                    setError(
                        "Your session has expired. Please login again."
                    );
                } else if (err.response?.status === 403) {
                    setError(
                        "You are not authorized to view practicals."
                    );
                } else {
                    setError(
                        "Failed to load practicals from the server."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        loadPracticals();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}
            <nav className="bg-blue-900 text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                    <div>
                        <h1 className="text-2xl font-bold">
                            FishPro
                        </h1>

                        <p className="text-blue-200 text-sm">
                            Student Simulation Portal
                        </p>
                    </div>

                    <div className="flex items-center gap-5">

                        <span className="hidden md:block">
                            {user?.name || "Student"}
                        </span>

                        <button
                            onClick={logout}
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                        >
                            Logout
                        </button>

                    </div>

                </div>
            </nav>

            {/* Main */}
            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-bold text-gray-800">
                        Available Practicals
                    </h2>

                    <p className="text-gray-600 mt-2">
                        Select a practical created by your lecturer
                        to start your simulation.
                    </p>

                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="bg-white rounded-xl shadow p-12 text-center">
                        <div className="text-4xl mb-4">
                            ⏳
                        </div>

                        <p className="text-gray-600">
                            Loading available practicals...
                        </p>
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && practicals.length === 0 && (
                    <div className="bg-white rounded-xl shadow p-12 text-center">

                        <div className="text-5xl mb-4">
                            📚
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            No Practicals Available
                        </h3>

                        <p className="text-gray-600">
                            Your lecturer has not published any
                            practicals yet.
                        </p>

                    </div>
                )}

                {/* Practical Cards */}
                {!loading && practicals.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {practicals.map((practical) => (

                            <div
                                key={practical.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                            >

                                {/* Card Header */}
                                <div className="bg-blue-800 text-white p-6">

                                    <div className="flex justify-between items-start gap-3">

                                        <h3 className="text-xl font-bold">
                                            {practical.title}
                                        </h3>

                                        <span className="bg-green-500 text-xs px-3 py-1 rounded-full">
                                            Available
                                        </span>

                                    </div>

                                </div>

                                {/* Card Content */}
                                <div className="p-6">

                                    <p className="text-gray-600 mb-5 line-clamp-3">
                                        {practical.description ||
                                            "No description provided."}
                                    </p>

                                    <div className="mb-5">

                                        <h4 className="font-semibold text-gray-800 mb-1">
                                            Objective
                                        </h4>

                                        <p className="text-sm text-gray-600 line-clamp-3">
                                            {practical.objective ||
                                                "No objective provided."}
                                        </p>

                                    </div>

                                    <div className="mb-6">

                                        <h4 className="font-semibold text-gray-800 mb-1">
                                            Principle
                                        </h4>

                                        <p className="text-sm text-gray-600 line-clamp-3">
                                            {practical.principle ||
                                                "No principle provided."}
                                        </p>

                                    </div>

                                    {/* Start Button */}
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/student/simulations/${practical.id}`
                                            )
                                        }
                                        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition"
                                    >
                                        View Practical
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="text-center text-gray-500 py-8">
                © {new Date().getFullYear()} FishPro Simulation System
            </footer>

        </div>
    );
}

export default Simulations;

