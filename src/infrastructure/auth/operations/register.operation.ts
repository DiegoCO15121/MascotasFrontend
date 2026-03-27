import {
  CreateUserMutation,
  CreateUserMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient, gql } from "@apollo/client";

const REGISTER_MUTATION = gql`
  mutation CreateUser($createUserInput: CreateUserInput!) {
    createUser(createUserInput: $createUserInput) {
      person {
        id
        firstName
        lastName
      }
      shelter {
        name
        id
      }
    }
  }
`;

export const registerOperation = async (
  client: ApolloClient,
  variables: CreateUserMutationVariables,
) => {
  const { data } = await client.mutate<
    CreateUserMutation,
    CreateUserMutationVariables
  >({ mutation: REGISTER_MUTATION, variables });

  return data?.createUser;
};
