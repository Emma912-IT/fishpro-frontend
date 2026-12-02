import api from "./api";

export const getQuestions = async (practicalId) => {
    const response = await api.get(
        `/practicals/${practicalId}/questions`
    );

    return response.data;
};

export const getQuestion = async (id) => {
    const response = await api.get(`/questions/${id}`);

    return response.data;
};

export const createQuestion = async (practicalId, questionData) => {
    const response = await api.post(
        `/practicals/${practicalId}/questions`,
        questionData
    );

    return response.data;
};

export const updateQuestion = async (id, questionData) => {
    const response = await api.put(
        `/questions/${id}`,
        questionData
    );

    return response.data;
};

export const deleteQuestion = async (id) => {
    const response = await api.delete(
        `/questions/${id}`
    );

    return response.data;
};