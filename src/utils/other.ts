import axios, { AxiosInstance } from "axios";

declare global {
    var axiosAgent: AxiosInstance;
}

// Initialisation de la variable globale
if (typeof globalThis.axiosAgent === 'undefined') {
    globalThis.axiosAgent = axios.create({
        baseURL: "localhost",
        withCredentials: true
    });
}

export {};