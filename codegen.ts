import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:8080/graphql",
  documents: "src/**/*.gql",
  generates: {
    "src/shared/api/graphql/generated/types.ts": {
      plugins: ["typescript"],
    },
    "src/shared/api/graphql/generated/operations.ts": {
      preset: "import-types",
      presetConfig: {
        typesPath: "./types",
      },
      plugins: ["typescript-operations"],
    },
    "src/shared/api/graphql/generated/react.ts": {
      preset: "import-types",
      presetConfig: {
        typesPath: "./operations",
      },
      plugins: ["typescript-react-apollo"],
      config: {
        apolloReactCommonImportFrom: "@apollo/client/react",
        apolloReactHooksImportFrom: "@apollo/client/react",
        nonOptionalTypename: false,
        skipTypename: false,
      },
    },
  },
};

export default config;
