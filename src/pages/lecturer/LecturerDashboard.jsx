import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function LecturerDashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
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

                    <div className="flex items-center gap-4">

                        <div className="hidden text-right sm:block">
                            <p className="font-semibold">
                                {user?.name || "Lecturer"}
                            </p>

                            <p className="text-xs text-blue-100">
                                Lecturer
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </nav>


            {/* MAIN */}
            <main className="mx-auto max-w-7xl px-6 py-8">

                {/* WELCOME */}
                <section className="mb-8">

                    <h2 className="text-3xl font-bold text-slate-800">
                        Welcome, {user?.name || "Lecturer"} 👋
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Create practicals, manage questions and monitor
                        student simulations.
                    </p>

                </section>


                {/* STATISTICS */}
                <section className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* PRACTICALS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4 text-3xl">
                            🧪
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            8
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Total Practicals
                        </p>

                    </div>


                    {/* QUESTIONS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4 text-3xl">
                            📝
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            65
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Questions
                        </p>

                    </div>


                    {/* STUDENTS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4 text-3xl">
                            👨‍🎓
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            120
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Students
                        </p>

                    </div>


                    {/* RESULTS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4 text-3xl">
                            📊
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            95
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Results Submitted
                        </p>

                    </div>

                </section>


                {/* ACTIONS */}
                <section className="mb-8">

                    <h2 className="mb-5 text-2xl font-bold text-slate-800">
                        Practical Management
                    </h2>

                    <div className="grid gap-6 md:grid-cols-3">


                        {/* CREATE PRACTICAL */}
                        <button
                            onClick={() =>
                                navigate("/lecturer/practicals/create")
                            }
                            className="rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
                                ➕
                            </div>

                            <h3 className="text-xl font-bold text-slate-800">
                                Create Practical
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Create a new fish or marine food practical
                                simulation for students.
                            </p>

                            <span className="mt-5 inline-block font-semibold text-blue-600">
                                Create Practical →
                            </span>

                        </button>


                        {/* MANAGE PRACTICALS */}
                        <button
                            onClick={() =>
                                navigate("/lecturer/practicals")
                            }
                            className="rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl">
                                🧪
                            </div>

                            <h3 className="text-xl font-bold text-slate-800">
                                Manage Practicals
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                View, edit and manage practical simulations
                                you have created.
                            </p>

                            <span className="mt-5 inline-block font-semibold text-green-600">
                                Manage Practicals →
                            </span>

                        </button>


                        {/* QUESTIONS */}
                        <button
                            onClick={() =>
                                navigate("/lecturer/questions")
                            }
                            className="rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-3xl">
                                📝
                            </div>

                            <h3 className="text-xl font-bold text-slate-800">
                                Manage Questions
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Add, edit and remove questions from
                                practical simulations.
                            </p>

                            <span className="mt-5 inline-block font-semibold text-purple-600">
                                Manage Questions →
                            </span>

                        </button>

                    </div>

                </section>


                {/* RECENT PRACTICALS */}
                <section>

                    <div className="mb-5 flex items-center justify-between">

                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                Recent Practicals
                            </h2>

                            <p className="text-sm text-slate-500">
                                Your recently created practical simulations.
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                navigate("/lecturer/practicals")
                            }
                            className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                            View All
                        </button>

                    </div>


                    <div className="overflow-hidden rounded-xl bg-white shadow-sm">

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-50">

                                    <tr>

                                        <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                            Practical
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                            Questions
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                            Status
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                            Action
                                        </th>

                                    </tr>

                                </thead>

                                <tbody className="divide-y">

                                    <tr>

                                        <td className="px-6 py-4">

                                            <p className="font-semibold text-slate-800">
                                                Fish Processing Practical
                                            </p>

                                            <p className="text-xs text-slate-400">
                                                Fish Processing
                                            </p>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            10
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                Published
                                            </span>

                                        </td>

                                        <td className="px-6 py-4">

                                            <button
                                                onClick={() =>
                                                    navigate("/lecturer/practicals")
                                                }
                                                className="font-semibold text-blue-600 hover:text-blue-800"
                                            >
                                                Manage
                                            </button>

                                        </td>

                                    </tr>


                                    <tr>

                                        <td className="px-6 py-4">

                                            <p className="font-semibold text-slate-800">
                                                Fish Preservation Practical
                                            </p>

                                            <p className="text-xs text-slate-400">
                                                Fish Preservation
                                            </p>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            8
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                                                Draft
                                            </span>

                                        </td>

                                        <td className="px-6 py-4">

                                            <button
                                                onClick={() =>
                                                    navigate("/lecturer/practicals")
                                                }
                                                className="font-semibold text-blue-600 hover:text-blue-800"
                                            >
                                                Manage
                                            </button>

                                        </td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>

                </section>

            </main>


            {/* FOOTER */}
            <footer className="mt-10 border-t bg-white py-5 text-center">

                <p className="text-sm text-slate-500">
                    © 2026 FishPro — Lecturer Portal
                </p>

            </footer>

        </div>
    );
}

export default LecturerDashboard;