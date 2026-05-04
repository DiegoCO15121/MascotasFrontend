import "dotenv/config";

const { extra, android, plugins, ...rest } = require("./app.json").expo;

export default {
  ...rest,
  android: {
    ...android,
    config: {
      googleMaps: {
        apiKey: process.env.GOOGLE_MAPS_API_KEY,
      },
    },
  },
  plugins: [
    ...(plugins.filter(
      (p) => !Array.isArray(p) || p[0] !== "react-native-maps"
    )),
    [
      "react-native-maps",
      {
        androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
        iosGoogleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
      },
    ],
  ],
  extra: {
    apiUrlAndroid: process.env.API_URL_ANDROID,
    apiUrlIos: process.env.API_URL_IOS,
    graphqlApiUrlAndroid: process.env.GRAPHQL_API_URL_ANDROID,
    graphqlApiUrlIos: process.env.GRAPHQL_API_URL_IOS,
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
  },
};

