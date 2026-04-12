import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

export const restClient = axios.create({ baseURL });
