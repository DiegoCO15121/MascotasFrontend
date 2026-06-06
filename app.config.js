import "dotenv/config";

const config = require("./app.json");

module.exports = {
  expo: {
    ...config.expo,

    android: {
      ...config.expo.android,

      config: {
        googleMaps: {
          apiKey: process.env.GOOGLE_MAPS_API_KEY,
        },
      },
    },

    extra: {
      ...config.expo.extra,

      apiUrlAndroid: process.env.API_URL_ANDROID,
      apiUrlIos: process.env.API_URL_IOS,

      graphqlApiUrlAndroid:
        process.env.GRAPHQL_API_URL_ANDROID,

      graphqlApiUrlIos:
        process.env.GRAPHQL_API_URL_IOS,

      googleMapsApiKey:
        process.env.GOOGLE_MAPS_API_KEY,
    },
  },
};