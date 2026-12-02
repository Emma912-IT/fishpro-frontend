import api from "./api";

// Get all options for a question
export const getQuestionOptions = async (questionId) => {
    const response = await api.get(
        `/questions/${questionId}/options`
    );

    return response.data;
};

// Create an option
export const createQuestionOption = async (
    questionId,
    optionData
) => {
    const response = await api.post(
        `/questions/${questionId}/options`,
        optionData
    );

    return response.data;
};

// Update an option
export const updateQuestionOption = async (
    id,
    optionData
) => {
    const response = await api.put(
        `/questions/options/${id}`,
        optionData
    );

    return response.data;
};

// Delete an option
export const deleteQuestionOption = async (id) => {
    const response = await api.delete(
        `/questions/options/${id}`
    );

    return response.data;
};
