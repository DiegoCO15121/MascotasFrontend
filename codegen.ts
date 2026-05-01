import type { CodegenConfig } from "@graphql-codegen/cli";
import * as dotenv from "dotenv";

dotenv.config();

const config: CodegenConfig = {
  schema: process.env.GRAPHQL_API_URL_IOS!,
  documents: [
    "src/infrastructure/**/*.graphql",
  ],
  generates: {
    "./src/infrastructure/graphql/generated/": {
      preset: "client",
      plugins: [],
    },
  },
};

export default config;