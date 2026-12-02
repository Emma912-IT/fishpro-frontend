import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getPractical } from "../../services/practicalService";
import { getQuestions } from "../../services/questionService";
import { getQuestionOptions } from "../../services/questionOptionService";

import {
    startSimulation,
    submitAnswer,
    calculateResult,
} from "../../services/simulationService";

function TakeSimulation() {
    const { practicalId } = useParams();
    const navigate = useNavigate();

    const [practical, setPractical] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [options, setOptions] = useState({});

    const [answers, setAnswers] = useState({});

    const [simulation, setSimulation] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);

                const practicalData =
                    await getPractical(practicalId);

                const questionData =
                    await getQuestions(practicalId);

                setPractical(practicalData);
                setQuestions(questionData);

                const optionMap = {};

                for (const question of questionData) {
                    optionMap[question.id] =
                        await getQuestionOptions(
                            question.id
                        );
                }

                setOptions(optionMap);

                const simulationData =
                    await startSimulation(
                        Number(practicalId)
                    );

                setSimulation(simulationData);

            } catch (err) {
                console.error(err);
                setError(
                    "Failed to load this practical."
                );
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [practicalId]);

    const handleAnswerChange = (
        questionId,
        optionId
    ) => {
        setAnswers((current) => ({
            ...current,
            [questionId]: optionId,
        }));
    };

    const handleSubmit = async () => {
        if (!simulation) {
            setError("Simulation was not started.");
            return;
        }

        if (questions.length === 0) {
            setError("There are no questions.");
            return;
        }

        const unanswered = questions.filter(
            (question) =>
                !answers[question.id]
        );

        if (unanswered.length > 0) {
            setError(
                `Please answer all questions. ${unanswered.length} question(s) remaining.`
            );

            return;
        }

        try {
            setSubmitting(true);
            setError("");

            for (const question of questions) {
                await submitAnswer(
                    simulation.id,
                    {
                        questionId: question.id,
                        selectedOptionId:
                            answers[question.id],
                    }
                );
            }

            await calculateResult(
                simulation.id
            );

            navigate(
                `/student/simulations/${simulation.id}/result`
            );

        } catch (err) {
            console.error(err);

            setError(
                "Failed to submit your answers."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-gray-600">
                    Loading practical...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">

            <nav className="bg-blue-900 text-white">
                <div className="max-w-5xl mx-auto px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        FishPro
                    </h1>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-6 py-8">

                {error && (
                    <div className="mb-6 bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-lg">
                        {error}
                    </div>
                )}

                {practical && (
                    <div className="bg-white rounded-xl shadow p-6 mb-8">

                        <h2 className="text-3xl font-bold text-gray-800">
                            {practical.title}
                        </h2>

                        <p className="text-gray-600 mt-3">
                            {practical.description}
                        </p>

                        {practical.objective && (
                            <div className="mt-5">

                                <h3 className="font-bold">
                                    Objective
                                </h3>

                                <p className="text-gray-600 mt-1">
                                    {practical.objective}
                                </p>

                            </div>
                        )}

                    </div>
                )}

                {questions.map(
                    (question, index) => (
                        <div
                            key={question.id}
                            className="bg-white rounded-xl shadow p-6 mb-6"
                        >

                            <div className="flex justify-between mb-4">

                                <h3 className="text-lg font-bold text-gray-800">
                                    {index + 1}.{" "}
                                    {question.questionText}
                                </h3>

                                <span className="text-sm text-blue-700 font-semibold">
                                    {question.marks} marks
                                </span>

                            </div>

                            <div className="space-y-3">

                                {(
                                    options[
                                        question.id
                                    ] || []
                                ).map(
                                    (option) => (
                                        <label
                                            key={
                                                option.id
                                            }
                                            className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:bg-blue-50"
                                        >

                                            <input
                                                type="radio"
                                                name={`question-${question.id}`}
                                                value={
                                                    option.id
                                                }
                                                checked={
                                                    answers[
                                                        question.id
                                                    ] ===
                                                    option.id
                                                }
                                                onChange={() =>
                                                    handleAnswerChange(
                                                        question.id,
                                                        option.id
                                                    )
                                                }
                                            />

                                            <span>
                                                {
                                                    option.optionText
                                                }
                                            </span>

                                        </label>
                                    )
                                )}

                            </div>

                        </div>
                    )
                )}

                {questions.length > 0 && (
                    <div className="bg-white rounded-xl shadow p-6">

                        <button
                            onClick={
                                handleSubmit
                            }
                            disabled={
                                submitting
                            }
                            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-lg"
                        >
                            {submitting
                                ? "Submitting..."
                                : "Submit Practical"}
                        </button>

                    </div>
                )}

            </main>

        </div>
    );
}

export default TakeSimulation;

