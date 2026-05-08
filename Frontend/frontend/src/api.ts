import axios from "axios";

const API=axios.create({
    baseURL:"http://127.0.01:8000",
});
export default API;