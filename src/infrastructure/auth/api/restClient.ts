import axios from "axios";
import { Platform } from "react-native";

const baseURL =
  Platform.OS === "android"
    ? "http://192.168.0.11:3000/api/auth"
    : "http://localhost:3000/api/auth";

export const restClient = axios.create({ baseURL });
