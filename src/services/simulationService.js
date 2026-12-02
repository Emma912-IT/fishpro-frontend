import api from "./api";

export const startSimulation = async (practicalId) => {
    const response = await api.post("/simulations/start", {
        practicalId,
    });

    return response.data;
};

export const submitAnswer = async (
    simulationId,
    answerData
) => {
    const response = await api.post(
        `/simulations/${simulationId}/answers`,
        answerData
    );

    return response.data;
};

export const calculateResult = async (simulationId) => {
    const response = await api.post(
        `/simulations/${simulationId}/calculate-result`
    );

    return response.data;
};

export const getResult = async (simulationId) => {
    const response = await api.get(
        `/simulations/${simulationId}/result`
    );

    return response.data;
};

