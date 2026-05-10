/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "mutation CreateAdoptionRequest($createAdoptionRequestInput: CreateAdoptionRequestInput!) {\n  createAdoptionRequest(createAdoptionRequestInput: $createAdoptionRequestInput) {\n    id\n    status\n  }\n}": typeof types.CreateAdoptionRequestDocument,
    "mutation UpdateAdoptionRequestStatus($updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput!) {\n  updateAdoptionRequestStatus(\n    updateAdoptionRequestStatusInput: $updateAdoptionRequestStatusInput\n  ) {\n    id\n  }\n}": typeof types.UpdateAdoptionRequestStatusDocument,
    "query Breeds($limit: Int, $search: String, $specie: Specie) {\n  breeds(limit: $limit, search: $search, specie: $specie) {\n    data {\n      id\n      name\n      specie\n    }\n    total\n  }\n}": typeof types.BreedsDocument,
    "mutation CreatePost($createPostInput: CreatePetPostInput!) {\n  createPost(createPostInput: $createPostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}": typeof types.CreatePostDocument,
    "mutation RemovePost($removePostId: String!) {\n  removePost(id: $removePostId) {\n    id\n  }\n}": typeof types.RemovePostDocument,
    "mutation UpdatePost($updatePostId: ID!, $updatePostInput: UpdatePetPostInput!) {\n  updatePost(id: $updatePostId, updatePostInput: $updatePostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}": typeof types.UpdatePostDocument,
    "query PetPostDetails($petPostDetailsId: String!) {\n  petPostDetails(id: $petPostDetailsId) {\n    petPost {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n    canRequestAdoption {\n      canRequest\n      reason\n    }\n  }\n}": typeof types.PetPostDetailsDocument,
    "query Posts($postType: PostType, $cursor: String, $limit: Int) {\n  posts(postType: $postType, cursor: $cursor, limit: $limit) {\n    hasNextPage\n    cursor\n    data {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n  }\n}": typeof types.PostsDocument,
};
const documents: Documents = {
    "mutation CreateAdoptionRequest($createAdoptionRequestInput: CreateAdoptionRequestInput!) {\n  createAdoptionRequest(createAdoptionRequestInput: $createAdoptionRequestInput) {\n    id\n    status\n  }\n}": types.CreateAdoptionRequestDocument,
    "mutation UpdateAdoptionRequestStatus($updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput!) {\n  updateAdoptionRequestStatus(\n    updateAdoptionRequestStatusInput: $updateAdoptionRequestStatusInput\n  ) {\n    id\n  }\n}": types.UpdateAdoptionRequestStatusDocument,
    "query Breeds($limit: Int, $search: String, $specie: Specie) {\n  breeds(limit: $limit, search: $search, specie: $specie) {\n    data {\n      id\n      name\n      specie\n    }\n    total\n  }\n}": types.BreedsDocument,
    "mutation CreatePost($createPostInput: CreatePetPostInput!) {\n  createPost(createPostInput: $createPostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}": types.CreatePostDocument,
    "mutation RemovePost($removePostId: String!) {\n  removePost(id: $removePostId) {\n    id\n  }\n}": types.RemovePostDocument,
    "mutation UpdatePost($updatePostId: ID!, $updatePostInput: UpdatePetPostInput!) {\n  updatePost(id: $updatePostId, updatePostInput: $updatePostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}": types.UpdatePostDocument,
    "query PetPostDetails($petPostDetailsId: String!) {\n  petPostDetails(id: $petPostDetailsId) {\n    petPost {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n    canRequestAdoption {\n      canRequest\n      reason\n    }\n  }\n}": types.PetPostDetailsDocument,
    "query Posts($postType: PostType, $cursor: String, $limit: Int) {\n  posts(postType: $postType, cursor: $cursor, limit: $limit) {\n    hasNextPage\n    cursor\n    data {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n  }\n}": types.PostsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateAdoptionRequest($createAdoptionRequestInput: CreateAdoptionRequestInput!) {\n  createAdoptionRequest(createAdoptionRequestInput: $createAdoptionRequestInput) {\n    id\n    status\n  }\n}"): (typeof documents)["mutation CreateAdoptionRequest($createAdoptionRequestInput: CreateAdoptionRequestInput!) {\n  createAdoptionRequest(createAdoptionRequestInput: $createAdoptionRequestInput) {\n    id\n    status\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateAdoptionRequestStatus($updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput!) {\n  updateAdoptionRequestStatus(\n    updateAdoptionRequestStatusInput: $updateAdoptionRequestStatusInput\n  ) {\n    id\n  }\n}"): (typeof documents)["mutation UpdateAdoptionRequestStatus($updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput!) {\n  updateAdoptionRequestStatus(\n    updateAdoptionRequestStatusInput: $updateAdoptionRequestStatusInput\n  ) {\n    id\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Breeds($limit: Int, $search: String, $specie: Specie) {\n  breeds(limit: $limit, search: $search, specie: $specie) {\n    data {\n      id\n      name\n      specie\n    }\n    total\n  }\n}"): (typeof documents)["query Breeds($limit: Int, $search: String, $specie: Specie) {\n  breeds(limit: $limit, search: $search, specie: $specie) {\n    data {\n      id\n      name\n      specie\n    }\n    total\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreatePost($createPostInput: CreatePetPostInput!) {\n  createPost(createPostInput: $createPostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}"): (typeof documents)["mutation CreatePost($createPostInput: CreatePetPostInput!) {\n  createPost(createPostInput: $createPostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation RemovePost($removePostId: String!) {\n  removePost(id: $removePostId) {\n    id\n  }\n}"): (typeof documents)["mutation RemovePost($removePostId: String!) {\n  removePost(id: $removePostId) {\n    id\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdatePost($updatePostId: ID!, $updatePostInput: UpdatePetPostInput!) {\n  updatePost(id: $updatePostId, updatePostInput: $updatePostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}"): (typeof documents)["mutation UpdatePost($updatePostId: ID!, $updatePostInput: UpdatePetPostInput!) {\n  updatePost(id: $updatePostId, updatePostInput: $updatePostInput) {\n    id\n    postType\n    petName\n    yearOfBirth\n    breed {\n      name\n      specie\n      id\n    }\n    user {\n      id\n    }\n    location {\n      latitude\n      longitude\n    }\n    sex\n    size\n    description\n    color\n    isSterilized\n    isVaccinated\n    images {\n      url\n    }\n    commentCount\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query PetPostDetails($petPostDetailsId: String!) {\n  petPostDetails(id: $petPostDetailsId) {\n    petPost {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n    canRequestAdoption {\n      canRequest\n      reason\n    }\n  }\n}"): (typeof documents)["query PetPostDetails($petPostDetailsId: String!) {\n  petPostDetails(id: $petPostDetailsId) {\n    petPost {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n    canRequestAdoption {\n      canRequest\n      reason\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Posts($postType: PostType, $cursor: String, $limit: Int) {\n  posts(postType: $postType, cursor: $cursor, limit: $limit) {\n    hasNextPage\n    cursor\n    data {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n  }\n}"): (typeof documents)["query Posts($postType: PostType, $cursor: String, $limit: Int) {\n  posts(postType: $postType, cursor: $cursor, limit: $limit) {\n    hasNextPage\n    cursor\n    data {\n      id\n      postType\n      petName\n      yearOfBirth\n      breed {\n        name\n        specie\n        id\n      }\n      user {\n        id\n        profileImageUrl\n        person {\n          firstName\n          lastName\n        }\n        shelter {\n          name\n          description\n        }\n      }\n      location {\n        latitude\n        longitude\n      }\n      sex\n      size\n      description\n      color\n      isSterilized\n      isVaccinated\n      images {\n        url\n      }\n      commentCount\n      lostPost {\n        lastSeenDate\n        lastSeenTime\n        additionalInfo\n        reward\n      }\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;