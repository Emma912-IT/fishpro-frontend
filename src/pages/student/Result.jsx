import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getResult } from "../../services/simulationService";

function Result() {
    const { simulationId } = useParams();
    const navigate = useNavigate();

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadResult = async () => {
            try {
                const data =
                    await getResult(simulationId);

                setResult(data);

            } catch (err) {
                console.error(err);
                setError(
                    "Failed to load your result."
                );
            } finally {
                setLoading(false);
            }
        };

        loadResult();
    }, [simulationId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading result...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">

            <main className="max-w-3xl mx-auto px-6 py-12">

                <div className="bg-white rounded-2xl shadow-lg p-8 text-center">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Practical Result
                    </h1>

                    {error && (
                        <p className="text-red-600 mt-5">
                            {error}
                        </p>
                    )}

                    {result && (
                        <>
                            <div className="mt-8">

                                <p className="text-gray-500">
                                    Percentage
                                </p>

                                <p className="text-5xl font-bold text-blue-700 mt-2">
                                    {result.percentage}%
                                </p>

                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

                                <div className="bg-gray-100 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500">
                                        Questions
                                    </p>

                                    <p className="text-2xl font-bold">
                                        {result.totalQuestions}
                                    </p>
                                </div>

                                <div className="bg-green-100 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500">
                                        Correct
                                    </p>

                                    <p className="text-2xl font-bold text-green-700">
                                        {result.correctAnswers}
                                    </p>
                                </div>

                                <div className="bg-red-100 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500">
                                        Wrong
                                    </p>

                                    <p className="text-2xl font-bold text-red-700">
                                        {result.wrongAnswers}
                                    </p>
                                </div>

                                <div className="bg-blue-100 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500">
                                        Marks
                                    </p>

                                    <p className="text-2xl font-bold text-blue-700">
                                        {result.marksObtained}
                                    </p>
                                </div>

                            </div>

                            <div className="mt-8">

                                <span
                                    className={`inline-block px-8 py-3 rounded-full font-bold ${
                                        result.result ===
                                        "PASS"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {result.result}
                                </span>

                            </div>

                        </>
                    )}

                    <button
                        onClick={() =>
                            navigate(
                                "/student/simulations"
                            )
                        }
                        className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        Back to Practicals
                    </button>

                </div>

            </main>

        </div>
    );
}

export default Result;
