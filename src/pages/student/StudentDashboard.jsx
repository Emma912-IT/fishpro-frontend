import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function StudentDashboard() {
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
                            Fish & Marine Food Products
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <div className="hidden text-right sm:block">
                            <p className="font-semibold">
                                {user?.name || "Student"}
                            </p>

                            <p className="text-xs text-blue-100">
                                Student
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                            Logout
                        </button>

                    </div>
                </div>
            </nav>


            {/* MAIN CONTENT */}
            <main className="mx-auto max-w-7xl px-6 py-8">

                {/* WELCOME */}
                <section className="mb-8">

                    <h2 className="text-3xl font-bold text-slate-800">
                        Welcome, {user?.name || "Student"} 
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Manage your practicals, simulations and academic results.
                    </p>

                </section>


                {/* SUMMARY CARDS */}
                <section className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* PRACTICALS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-3xl">🧪</span>

                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                Available
                            </span>
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            8
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Practicals
                        </p>

                    </div>


                    {/* COMPLETED */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4">
                            <span className="text-3xl">✅</span>
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            5
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Completed
                        </p>

                    </div>


                    {/* RESULTS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4">
                            <span className="text-3xl">📊</span>
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            5
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Results Available
                        </p>

                    </div>


                    {/* NOTIFICATIONS */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-4">
                            <span className="text-3xl">🔔</span>
                        </div>

                        <h3 className="text-3xl font-bold text-slate-800">
                            3
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Notifications
                        </p>

                    </div>

                </section>


                {/* MAIN GRID */}
                <section className="grid gap-8 lg:grid-cols-3">

                    {/* AVAILABLE SIMULATIONS */}
                    <div className="lg:col-span-2">

                        <div className="mb-5 flex items-center justify-between">

                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">
                                    Available Simulations
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Choose a practical simulation to begin.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/student/simulations")}
                                className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                                View All
                            </button>

                        </div>


                        {/* SIMULATION CARD 1 */}
                        <div className="mb-5 rounded-xl bg-white p-6 shadow-sm">

                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                                <div>

                                    <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                        Practical
                                    </span>

                                    <h3 className="text-xl font-bold text-slate-800">
                                        Fish Processing Practical
                                    </h3>

                                    <p className="mt-2 text-sm text-slate-500">
                                        Learn and simulate the basic procedures
                                        involved in fish processing.
                                    </p>

                                    <div className="mt-4 flex gap-5 text-xs text-slate-500">
                                        <span>⏱ 30 Minutes</span>
                                        <span>📝 10 Questions</span>
                                    </div>

                                </div>

                                <button
                                    onClick={() => navigate("/student/simulations")}
                                    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Start Simulation
                                </button>

                            </div>

                        </div>


                        {/* SIMULATION CARD 2 */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                                <div>

                                    <span className="mb-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                        Practical
                                    </span>

                                    <h3 className="text-xl font-bold text-slate-800">
                                        Fish Preservation Practical
                                    </h3>

                                    <p className="mt-2 text-sm text-slate-500">
                                        Explore different fish preservation
                                        techniques through simulation.
                                    </p>

                                    <div className="mt-4 flex gap-5 text-xs text-slate-500">
                                        <span>⏱ 25 Minutes</span>
                                        <span>📝 8 Questions</span>
                                    </div>

                                </div>

                                <button
                                    onClick={() => navigate("/student/simulations")}
                                    className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                                >
                                    Start Simulation
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* RIGHT SIDEBAR */}
                    <div className="space-y-6">

                        {/* QUICK ACTIONS */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-5 text-xl font-bold text-slate-800">
                                Quick Actions
                            </h2>

                            <div className="space-y-3">

                                <button
                                    onClick={() => navigate("/student/simulations")}
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    🧪 View Simulations
                                </button>

                                <button
                                    onClick={() => navigate("/student/results")}
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    📊 View My Results
                                </button>

                                <button
                                    onClick={() => navigate("/student/profile")}
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    👤 My Profile
                                </button>

                            </div>

                        </div>


                        {/* RECENT ACTIVITY */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-5 text-xl font-bold text-slate-800">
                                Recent Activity
                            </h2>

                            <div className="space-y-5">

                                <div className="flex gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100">
                                        ✅
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-700">
                                            Simulation completed
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            Fish Handling Practical
                                        </p>
                                    </div>

                                </div>


                                <div className="flex gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        📊
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-700">
                                            Result available
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            Fish Preservation Practical
                                        </p>
                                    </div>

                                </div>


                                <div className="flex gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-100">
                                        🔔
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-700">
                                            New notification
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            New practical available
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>


            {/* FOOTER */}
            <footer className="mt-10 border-t bg-white py-5 text-center">

                <p className="text-sm text-slate-500">
                    © 2026 FishPro — Fish & Marine Food Products
                </p>

            </footer>

        </div>
    );
}

export default StudentDashboard;