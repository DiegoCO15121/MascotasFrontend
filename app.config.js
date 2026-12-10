import "dotenv/config";

module.exports = ({ config }) => ({
  ...config,
  name: config.name,
  slug: config.slug,

  ios: {
    ...config.ios,
    config: {
      ...config.ios?.config,
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
    },
  },

  android: {
    ...config.android,
    googleServicesFile: "./google-services.json",
    config: {
      googleMaps: {
        apiKey: process.env.GOOGLE_MAPS_API_KEY,
      },
    },
  },

  plugins: [
    ...(config.plugins ?? []),
    [
      "expo-build-properties",
      {
        android: {
          usesCleartextTraffic: true,
        },
      },
    ],
  ],

  extra: {
    router: {},               
    eas: {
      projectId: "87f04b6d-5f67-48a5-a7b5-a715fe8ac64a",
    },

    apiUrlAndroid: process.env.API_URL_ANDROID,
    apiUrlIos: process.env.API_URL_IOS,
    graphqlApiUrlAndroid: process.env.GRAPHQL_API_URL_ANDROID,
    graphqlApiUrlIos: process.env.GRAPHQL_API_URL_IOS,
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
  },
});
