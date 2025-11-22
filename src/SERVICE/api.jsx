import axios from "axios";

// const BASE_URL = `${import.meta.env.VITE_API_URL}/api/qna/ask`;

const apiBase = import.meta.env.VITE_API_URL.trim().replace(/\/+$/, "");
const BASE_URL = `${apiBase}/api/qna/ask`;


export const fetchChatResponse = async (question) => {
    try {
        const response = await axios.post(BASE_URL, { question });
        return response.data;
    } catch (error) {
        console.error("Error fetching chat response:", error);
        throw error;
    }
};

// console.log("API URL =", import.meta.env.VITE_API_URL);
console.log("API URL =", JSON.stringify(apiBase));


