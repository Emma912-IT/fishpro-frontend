
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getQuestions,
    createQuestion,
    deleteQuestion,
} from "../../services/questionService";

import {
    getQuestionOptions,
    createQuestionOption,
    deleteQuestionOption,
} from "../../services/questionOptionService";

function Questions() {
    const { practicalId } = useParams();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [options, setOptions] = useState({});

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showQuestionForm, setShowQuestionForm] = useState(false);

    const [questionForm, setQuestionForm] = useState({
        questionText: "",
        questionType: "MULTIPLE_CHOICE",
        marks: 1,
        questionOrder: 1,
    });

    const [optionForms, setOptionForms] = useState({});

    // =========================
    // LOAD QUESTIONS
    // =========================
    const loadQuestions = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getQuestions(practicalId);

            setQuestions(data);

            const optionData = {};

            for (const question of data) {
                try {
                    const questionOptions =
                        await getQuestionOptions(question.id);

                    optionData[question.id] = questionOptions;
                } catch (err) {
                    console.error(
                        `Failed to load options for question ${question.id}`,
                        err
                    );

                    optionData[question.id] = [];
                }
            }

            setOptions(optionData);
        } catch (err) {
            console.error(err);

            if (err.response?.status === 401) {
                setError("You are not authenticated. Please login again.");
            } else if (err.response?.status === 403) {
                setError("You do not have permission to view questions.");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Failed to load questions."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadQuestions();
    }, [practicalId]);

    // =========================
    // QUESTION FORM
    // =========================
    const handleQuestionChange = (e) => {
        const { name, value } = e.target;

        setQuestionForm((prev) => ({
            ...prev,
            [name]:
                name === "marks" || name === "questionOrder"
                    ? Number(value)
                    : value,
        }));
    };

    // =========================
    // CREATE QUESTION
    // =========================
    const handleCreateQuestion = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        try {
            const createdQuestion = await createQuestion(
                practicalId,
                questionForm
            );

            setSuccess("Question created successfully.");

            setQuestionForm({
                questionText: "",
                questionType: "MULTIPLE_CHOICE",
                marks: 1,
                questionOrder: questions.length + 2,
            });

            setShowQuestionForm(false);

            setQuestions((prev) => [
                ...prev,
                createdQuestion,
            ]);

            setOptions((prev) => ({
                ...prev,
                [createdQuestion.id]: [],
            }));
        } catch (err) {
            console.error(err);

            console.error(
                "Backend response:",
                err.response?.data
            );

            setError(
                err.response?.data?.message ||
                "Failed to create question."
            );
        }
    };

    // =========================
    // DELETE QUESTION
    // =========================
    const handleDeleteQuestion = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this question?"
        );

        if (!confirmed) return;

        try {
            await deleteQuestion(id);

            setQuestions((prev) =>
                prev.filter((question) => question.id !== id)
            );

            setOptions((prev) => {
                const updated = { ...prev };
                delete updated[id];
                return updated;
            });

            setSuccess("Question deleted successfully.");
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to delete question."
            );
        }
    };

    // =========================
    // OPTION FORM
    // =========================
    const handleOptionChange = (questionId, field, value) => {
        setOptionForms((prev) => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                [field]: value,
            },
        }));
    };

    // =========================
    // CREATE OPTION
    // =========================
    const handleCreateOption = async (questionId) => {
        const form = optionForms[questionId] || {
            optionText: "",
            correct: false,
        };

        if (!form.optionText?.trim()) {
            setError("Please enter an option.");
            return;
        }

        try {
            setError("");

            const createdOption = await createQuestionOption(
                questionId,
                {
                    optionText: form.optionText,
                    correct: Boolean(form.correct),
                }
            );

            setOptions((prev) => ({
                ...prev,
                [questionId]: [
                    ...(prev[questionId] || []),
                    createdOption,
                ],
            }));

            setOptionForms((prev) => ({
                ...prev,
                [questionId]: {
                    optionText: "",
                    correct: false,
                },
            }));

            setSuccess("Option added successfully.");
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to create option."
            );
        }
    };

    // =========================
    // DELETE OPTION
    // =========================
    const handleDeleteOption = async (
        questionId,
        optionId
    ) => {
        const confirmed = window.confirm(
            "Delete this option?"
        );

        if (!confirmed) return;

        try {
            await deleteQuestionOption(optionId);

            setOptions((prev) => ({
                ...prev,
                [questionId]: (
                    prev[questionId] || []
                ).filter(
                    (option) => option.id !== optionId
                ),
            }));

            setSuccess("Option deleted successfully.");
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to delete option."
            );
        }
    };

    // =========================
    // LOADING
    // =========================
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">
                    Loading questions...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">

            {/* HEADER */}
            <div className="bg-slate-900 text-white px-6 py-5">
                <div className="max-w-6xl mx-auto flex justify-between items-center">

                    <div>
                        <h1 className="text-2xl font-bold">
                            Manage Questions
                        </h1>

                        <p className="text-slate-300 text-sm mt-1">
                            Practical ID: {practicalId}
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            navigate("/lecturer/practicals")
                        }
                        className="bg-white text-slate-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-200"
                    >
                        Back to Practicals
                    </button>
                </div>
            </div>

            <main className="max-w-6xl mx-auto p-6">

                {/* ERROR */}
                {error && (
                    <div className="mb-4 p-4 rounded-lg bg-red-100 text-red-700">
                        {error}
                    </div>
                )}

                {/* SUCCESS */}
                {success && (
                    <div className="mb-4 p-4 rounded-lg bg-green-100 text-green-700">
                        {success}
                    </div>
                )}

                {/* ADD QUESTION */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">

                    <div className="flex justify-between items-center">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                Questions
                            </h2>

                            <p className="text-gray-500 text-sm">
                                Create and manage practical questions.
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                setShowQuestionForm(
                                    !showQuestionForm
                                )
                            }
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
                        >
                            {showQuestionForm
                                ? "Cancel"
                                : "+ Add Question"}
                        </button>

                    </div>

                    {/* QUESTION FORM */}
                    {showQuestionForm && (
                        <form
                            onSubmit={handleCreateQuestion}
                            className="mt-6 border-t pt-6"
                        >

                            <div className="mb-4">
                                <label className="block font-medium mb-2">
                                    Question
                                </label>

                                <textarea
                                    name="questionText"
                                    value={
                                        questionForm.questionText
                                    }
                                    onChange={
                                        handleQuestionChange
                                    }
                                    required
                                    rows="4"
                                    className="w-full border rounded-lg px-4 py-3"
                                    placeholder="Enter the question..."
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">

                                <div>
                                    <label className="block font-medium mb-2">
                                        Question Type
                                    </label>

                                    <select
                                        name="questionType"
                                        value={
                                            questionForm.questionType
                                        }
                                        onChange={
                                            handleQuestionChange
                                        }
                                        className="w-full border rounded-lg px-4 py-3"
                                    >
                                        <option value="MULTIPLE_CHOICE">
                                            Multiple Choice
                                        </option>

                                        <option value="TRUE_FALSE">
                                            True / False
                                        </option>

                                        <option value="SHORT_ANSWER">
                                            Short Answer
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-medium mb-2">
                                        Marks
                                    </label>

                                    <input
                                        type="number"
                                        name="marks"
                                        min="1"
                                        value={
                                            questionForm.marks
                                        }
                                        onChange={
                                            handleQuestionChange
                                        }
                                        required
                                        className="w-full border rounded-lg px-4 py-3"
                                    />
                                </div>

                                <div>
                                    <label className="block font-medium mb-2">
                                        Question Order
                                    </label>

                                    <input
                                        type="number"
                                        name="questionOrder"
                                        min="1"
                                        value={
                                            questionForm.questionOrder
                                        }
                                        onChange={
                                            handleQuestionChange
                                        }
                                        required
                                        className="w-full border rounded-lg px-4 py-3"
                                    />
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="mt-5 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                            >
                                Create Question
                            </button>

                        </form>
                    )}
                </div>

                {/* QUESTIONS */}
                {questions.length === 0 ? (
                    <div className="bg-white rounded-xl p-10 text-center shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-700">
                            No questions yet
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Create the first question for this practical.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">

                        {questions
                            .sort(
                                (a, b) =>
                                    a.questionOrder -
                                    b.questionOrder
                            )
                            .map((question, index) => (

                                <div
                                    key={question.id}
                                    className="bg-white rounded-xl shadow-sm p-6"
                                >

                                    {/* QUESTION HEADER */}
                                    <div className="flex justify-between gap-4">

                                        <div className="flex gap-3">

                                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-lg">
                                                    {question.questionText}
                                                </h3>

                                                <div className="flex flex-wrap gap-2 mt-2">

                                                    <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                                                        {question.questionType}
                                                    </span>

                                                    <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                                                        {question.marks} mark(s)
                                                    </span>

                                                </div>
                                            </div>

                                        </div>

                                        <button
                                            onClick={() =>
                                                handleDeleteQuestion(
                                                    question.id
                                                )
                                            }
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                    {/* OPTIONS */}
                                    {question.questionType !==
                                        "SHORT_ANSWER" && (
                                        <div className="mt-6 ml-12">

                                            <h4 className="font-semibold mb-3">
                                                Answer Options
                                            </h4>

                                            {(options[
                                                question.id
                                            ] || []).length === 0 ? (
                                                <p className="text-gray-500 text-sm">
                                                    No options added yet.
                                                </p>
                                            ) : (
                                                <div className="space-y-2">

                                                    {(
                                                        options[
                                                            question.id
                                                        ] || []
                                                    ).map(
                                                        (option) => (
                                                            <div
                                                                key={
                                                                    option.id
                                                                }
                                                                className="flex items-center justify-between border rounded-lg p-3"
                                                            >

                                                                <div className="flex items-center gap-3">

                                                                    <span>
                                                                        {
                                                                            option.optionText
                                                                        }
                                                                    </span>

                                                                    {option.correct && (
                                                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                                                            Correct
                                                                        </span>
                                                                    )}

                                                                </div>

                                                                <button
                                                                    onClick={() =>
                                                                        handleDeleteOption(
                                                                            question.id,
                                                                            option.id
                                                                        )
                                                                    }
                                                                    className="text-red-500 text-sm"
                                                                >
                                                                    Delete
                                                                </button>

                                                            </div>
                                                        )
                                                    )}

                                                </div>
                                            )}

                                            {/* ADD OPTION */}
                                            <div className="mt-4 flex flex-col md:flex-row gap-3">

                                                <input
                                                    type="text"
                                                    value={
                                                        optionForms[
                                                            question.id
                                                        ]?.optionText ||
                                                        ""
                                                    }
                                                    onChange={(e) =>
                                                        handleOptionChange(
                                                            question.id,
                                                            "optionText",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Enter option"
                                                    className="flex-1 border rounded-lg px-4 py-2"
                                                />

                                                <label className="flex items-center gap-2 px-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            optionForms[
                                                                question.id
                                                            ]?.correct ||
                                                            false
                                                        }
                                                        onChange={(e) =>
                                                            handleOptionChange(
                                                                question.id,
                                                                "correct",
                                                                e.target.checked
                                                            )
                                                        }
                                                    />

                                                    Correct
                                                </label>

                                                <button
                                                    onClick={() =>
                                                        handleCreateOption(
                                                            question.id
                                                        )
                                                    }
                                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                                >
                                                    Add Option
                                                </button>

                                            </div>

                                        </div>
                                    )}

                                </div>

                            ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default Questions;
