import axios from "axios";

const API = "http://localhost:5000/api/ai";

export const chatWithAI = async (message) => {

  const { data } = await axios.post(`${API}/chat`, {
    message,
  });

  return data.reply;

};