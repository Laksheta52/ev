import axios from "axios";

const BASE_URL = "http://127.0.0.1:5000";

export const sendEVData = async (evData: any) => {
  try {
    const res = await axios.post(`${BASE_URL}/data`, evData);
    return res.data;
  } catch (err) {
    console.error("Error sending data:", err);
  }
};

export const getLatestData = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/data`);
    return res.data;
  } catch (err) {
    console.error("Error fetching data:", err);
  }
};
