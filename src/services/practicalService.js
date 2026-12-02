import api from "./api";

// Get all practicals
export const getPracticals = async () => {
    const response = await api.get("/practicals");
    return response.data;
};

// Get one practical
export const getPractical = async (id) => {
    const response = await api.get(`/practicals/${id}`);
    return response.data;
};

// Create practical
export const createPractical = async (practicalData) => {
    const response = await api.post(
        "/practicals",
        practicalData
    );

    return response.data;
};

// Update practical
export const updatePractical = async (id, practicalData) => {
    const response = await api.put(
        `/practicals/${id}`,
        practicalData
    );

    return response.data;
};

// Delete practical
export const deletePractical = async (id) => {
    const response = await api.delete(
        `/practicals/${id}`
    );

    return response.data;
};
