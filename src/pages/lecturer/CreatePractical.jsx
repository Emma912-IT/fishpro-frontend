import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPractical } from "../../services/practicalService";

function CreatePractical() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        objective: "",
        principle: "",
        active: true,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const practical = await createPractical(formData);

            console.log("Created practical:", practical);

            setSuccess("Practical created successfully!");

            setTimeout(() => {
                navigate("/lecturer/practicals");
            }, 1000);

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to create practical."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100">

            {/* NAVBAR */}
            <nav className="bg-blue-700 text-white shadow-md">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                    <div>
                        <h1 className="text-xl font-bold">
                            FishPro
                        </h1>

                        <p className="text-xs text-blue-100">
                            Lecturer Portal
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/lecturer")}
                        className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                    >
                        Dashboard
                    </button>

                </div>

            </nav>


            {/* CONTENT */}
            <main className="mx-auto max-w-4xl px-6 py-8">

                <div className="mb-8">

                    <h2 className="text-3xl font-bold text-slate-800">
                        Create Practical
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Create a new practical for Fish & Marine Food Products.
                    </p>

                </div>


                {/* FORM */}
                <div className="rounded-2xl bg-white p-8 shadow-sm">

                    {error && (
                        <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                            {success}
                        </div>
                    )}


                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* TITLE */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Practical Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Fish Processing Practical"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        {/* DESCRIPTION */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what students will learn in this practical..."
                                rows="4"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        {/* OBJECTIVE */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Objective
                            </label>

                            <textarea
                                name="objective"
                                value={formData.objective}
                                onChange={handleChange}
                                placeholder="What is the objective of this practical?"
                                rows="4"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        {/* PRINCIPLE */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Principle
                            </label>

                            <textarea
                                name="principle"
                                value={formData.principle}
                                onChange={handleChange}
                                placeholder="Explain the scientific principle behind this practical..."
                                rows="5"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        {/* ACTIVE */}
                        <div className="rounded-lg bg-slate-50 p-4">

                            <label className="flex cursor-pointer items-center gap-3">

                                <input
                                    type="checkbox"
                                    name="active"
                                    checked={formData.active}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            active: e.target.checked,
                                        })
                                    }
                                    className="h-5 w-5 rounded border-slate-300 text-blue-600"
                                />

                                <div>

                                    <p className="font-semibold text-slate-700">
                                        Active Practical
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        Students can access this practical when it is active.
                                    </p>

                                </div>

                            </label>

                        </div>


                        {/* BUTTONS */}
                        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                            <button
                                type="button"
                                onClick={() => navigate("/lecturer")}
                                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Creating..."
                                    : "Create Practical"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
}

export default CreatePractical;