import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-e5653a7a.up.railway.app",
});

export default api;
