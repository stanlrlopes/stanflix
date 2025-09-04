import axios from "axios";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3", 
  params: {
    api_key: "6d90f65504129d989da5d91a5ac413f2",
    language: "pt-BR",
  },
});

// Constante para montar URL de imagens
export const IMG_500 = "https://image.tmdb.org/t/p/w500";