
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getPracticals,
    deletePractical,
} from "../../services/practicalService";
import { useAuth } from "../../context/AuthContext";

function Practicals() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [practicals, setPracticals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadPracticals = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getPracticals();
            setPracticals(data);
        } catch (err) {
            console.error(err);
            setError("Failed to load practicals.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPracticals();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this practical?"
        );

        if (!confirmed) return;

        try {
            await deletePractical(id);

            setPracticals((current) =>
                current.filter((practical) => practical.id !== id)
            );
        } catch (err) {
            console.error(err);
            setError("Failed to delete practical.");
        }
    };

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
                            Lecturer Portal
                        </p>
                    </div>

                    <div className="flex items-center gap-5">
                        <span className="hidden md:block">
                            {user?.name || "Lecturer"}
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

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Manage Practicals
                        </h2>

                        <p className="text-gray-600 mt-1">
                            Create, manage and prepare practical simulations
                            for students.
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            navigate("/lecturer/practicals/create")
                        }
                        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow"
                    >
                        + Create Practical
                    </button>

                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="bg-white rounded-xl shadow p-10 text-center">
                        <p className="text-gray-600">
                            Loading practicals...
                        </p>
                    </div>
                )}

                {/* Empty */}
                {!loading && practicals.length === 0 && (
                    <div className="bg-white rounded-xl shadow p-12 text-center">

                        <div className="text-5xl mb-4">
                            📚
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            No Practicals Found
                        </h3>

                        <p className="text-gray-600 mb-6">
                            You have not created any practicals yet.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/lecturer/practicals/create")
                            }
                            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
                        >
                            Create Your First Practical
                        </button>

                    </div>
                )}

                {/* Practicals */}
                {!loading && practicals.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {practicals.map((practical) => (
                            <div
                                key={practical.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                            >

                                {/* Card Header */}
                                <div className="bg-blue-800 text-white p-5">

                                    <div className="flex justify-between items-start gap-3">

                                        <h3 className="text-xl font-bold">
                                            {practical.title}
                                        </h3>

                                        <span
                                            className={`text-xs px-3 py-1 rounded-full ${
                                                practical.active
                                                    ? "bg-green-500"
                                                    : "bg-gray-500"
                                            }`}
                                        >
                                            {practical.active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>

                                    </div>

                                </div>

                                {/* Card Body */}
                                <div className="p-5">

                                    <p className="text-gray-600 text-sm mb-5 line-clamp-3">
                                        {practical.description ||
                                            "No description provided."}
                                    </p>

                                    <div className="mb-5">

                                        <p className="text-sm font-semibold text-gray-700 mb-1">
                                            Objective
                                        </p>

                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {practical.objective ||
                                                "No objective provided."}
                                        </p>

                                    </div>

                                    {/* Actions */}
                                    <div className="grid grid-cols-2 gap-2">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/lecturer/practicals/${practical.id}/questions`
                                                )
                                            }
                                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-semibold"
                                        >
                                            Questions
                                        </button>

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/lecturer/practicals/${practical.id}/edit`
                                                )
                                            }
                                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm font-semibold"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/lecturer/practicals/${practical.id}`
                                                )
                                            }
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-semibold"
                                        >
                                            View
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(practical.id)
                                            }
                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm font-semibold"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="text-center text-gray-500 py-8">
                <p>
                    © {new Date().getFullYear()} FishPro Simulation System
                </p>
            </footer>

        </div>
    );
}

export default Practicals;

