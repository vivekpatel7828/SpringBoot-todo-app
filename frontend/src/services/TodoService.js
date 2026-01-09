import axios from "axios";

const API_URL = "http://localhost:8585/api/todos"; // your backend URL

export const getTodos = (username) => {
    return axios.get(`${API_URL}/${username}`);
};

export const createTodo = (username, todo) => {
    return axios.post(`${API_URL}/${username}`, todo);
};

export const updateTodo = (id, todo) => {
    return axios.put(`${API_URL}/${id}`, todo);
};

export const deleteTodo = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
