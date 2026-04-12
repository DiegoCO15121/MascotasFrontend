import "dotenv/config";

export default {
  ...require("./app.json").expo,
  extra: {
    apiUrlAndroid: process.env.API_URL_ANDROID,
    apiUrlIos: process.env.API_URL_IOS,

    graphqlApiUrlAndroid: process.GRAPHQL_API_URL_ANDROID, 
    graphqlApiUrlIos: process.GRAPHQL_API_URL_IOS
  },
};