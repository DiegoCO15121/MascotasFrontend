/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
};

export type AdoptionRequest = {
  __typename?: 'AdoptionRequest';
  acceptsFollowUpVisits: Scalars['Boolean']['output'];
  allergyDetails?: Maybe<Scalars['String']['output']>;
  allowsPets?: Maybe<Scalars['Boolean']['output']>;
  createdAt: Scalars['String']['output'];
  hasAllergies: Scalars['Boolean']['output'];
  hasChildren: Scalars['Boolean']['output'];
  hasOtherPets: Scalars['Boolean']['output'];
  hoursAlone: Scalars['Float']['output'];
  housingType: HousingType;
  id: Scalars['ID']['output'];
  isOwned: Scalars['Boolean']['output'];
  otherPetsDetails?: Maybe<Scalars['String']['output']>;
  petPost: PetPost;
  petStayLocation: PetStayLocatioin;
  requesterUser: User;
  status: AdoptionRequestStatus;
  travelPlan: Scalars['String']['output'];
};

export enum AdoptionRequestStatus {
  Approved = 'APPROVED',
  Cancelled = 'CANCELLED',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export enum AdoptionRequestType {
  Received = 'RECEIVED',
  Sent = 'SENT'
}

export type Breed = {
  __typename?: 'Breed';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  specie: Specie;
};

export type BreedsResponse = {
  __typename?: 'BreedsResponse';
  data: Array<Breed>;
  total: Scalars['Int']['output'];
};

export type CanRequestAdoption = {
  __typename?: 'CanRequestAdoption';
  canRequest: Scalars['Boolean']['output'];
  reason?: Maybe<Scalars['String']['output']>;
};

export type Comment = {
  __typename?: 'Comment';
  content: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  user: User;
};

export type CommentResponse = {
  __typename?: 'CommentResponse';
  childrenCount: Scalars['Int']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  profileImageUrl?: Maybe<Scalars['String']['output']>;
  userId: Scalars['ID']['output'];
  userName: Scalars['String']['output'];
};

export type CreateAdoptionRequestInput = {
  acceptsFollowUpVisits: Scalars['Boolean']['input'];
  allergyDetails?: InputMaybe<Scalars['String']['input']>;
  allowsPets?: InputMaybe<Scalars['Boolean']['input']>;
  hasAllergies: Scalars['Boolean']['input'];
  hasChildren: Scalars['Boolean']['input'];
  hasOtherPets: Scalars['Boolean']['input'];
  hoursAlone: Scalars['Float']['input'];
  housingType: HousingType;
  isOwned: Scalars['Boolean']['input'];
  otherPetsDetails?: InputMaybe<Scalars['String']['input']>;
  petPostId: Scalars['String']['input'];
  petStayLocation: PetStayLocatioin;
  travelPlan: Scalars['String']['input'];
};

export type CreateCommentInput = {
  content: Scalars['String']['input'];
  parentId?: InputMaybe<Scalars['ID']['input']>;
  petPostId: Scalars['ID']['input'];
};

export type CreateCommentResponse = {
  __typename?: 'CreateCommentResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type CreateLocationInput = {
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
};

export type CreatePetPostInput = {
  breedId: Scalars['ID']['input'];
  color: Scalars['String']['input'];
  description: Scalars['String']['input'];
  isSterilized: Scalars['Boolean']['input'];
  isVaccinated: Scalars['Boolean']['input'];
  location: CreateLocationInput;
  lostPost?: InputMaybe<LostPostInput>;
  petName: Scalars['String']['input'];
  postType: PostType;
  sex: PetSex;
  size: PetSize;
  yearOfBirth: Scalars['Int']['input'];
};

export enum HousingType {
  Apartment = 'APARTMENT',
  Farm = 'FARM',
  House = 'HOUSE'
}

export type Location = {
  __typename?: 'Location';
  id: Scalars['String']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
};

export type LostPost = {
  __typename?: 'LostPost';
  additionalInfo?: Maybe<Scalars['String']['output']>;
  lastSeenDate: Scalars['String']['output'];
  lastSeenTime: Scalars['String']['output'];
  reward?: Maybe<Scalars['Float']['output']>;
};

export type LostPostInput = {
  additionalInfo?: InputMaybe<Scalars['String']['input']>;
  lastSeenDate: Scalars['String']['input'];
  lastSeenTime: Scalars['String']['input'];
  reward?: InputMaybe<Scalars['Float']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createAdoptionRequest: AdoptionRequest;
  createComment: CreateCommentResponse;
  createPost: PetPost;
  registerPushToken: User;
  removeComment: Comment;
  removePost: PetPost;
  updateAdoptionRequestStatus: AdoptionRequest;
  updateComment: Comment;
  updatePost: PetPost;
  updateProfile: User;
};


export type MutationCreateAdoptionRequestArgs = {
  createAdoptionRequestInput: CreateAdoptionRequestInput;
};


export type MutationCreateCommentArgs = {
  createCommentInput: CreateCommentInput;
};


export type MutationCreatePostArgs = {
  createPostInput: CreatePetPostInput;
};


export type MutationRegisterPushTokenArgs = {
  registerPushTokenInput: RegisterPushTokenInput;
};


export type MutationRemoveCommentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRemovePostArgs = {
  id: Scalars['String']['input'];
};


export type MutationUpdateAdoptionRequestStatusArgs = {
  updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput;
};


export type MutationUpdateCommentArgs = {
  commentId: Scalars['ID']['input'];
  updateCommentInput: UpdateCommentInput;
};


export type MutationUpdatePostArgs = {
  id: Scalars['ID']['input'];
  updatePostInput: UpdatePetPostInput;
};


export type MutationUpdateProfileArgs = {
  updateProfileInput: UpdateProfileInput;
};

export type Notification = {
  __typename?: 'Notification';
  body: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type PaginatedAdoptionRequests = {
  __typename?: 'PaginatedAdoptionRequests';
  cursor?: Maybe<Scalars['String']['output']>;
  data: Array<AdoptionRequest>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type PaginatedComments = {
  __typename?: 'PaginatedComments';
  cursor?: Maybe<Scalars['String']['output']>;
  data: Array<CommentResponse>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type PaginatedNotifications = {
  __typename?: 'PaginatedNotifications';
  cursor?: Maybe<Scalars['String']['output']>;
  data: Array<Notification>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type PaginatedPosts = {
  __typename?: 'PaginatedPosts';
  cursor?: Maybe<Scalars['String']['output']>;
  data: Array<PetPost>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Person = {
  __typename?: 'Person';
  firstName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
};

export type PersonInput = {
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
};

export type PetPost = {
  __typename?: 'PetPost';
  adoptionRequests?: Maybe<Array<AdoptionRequest>>;
  breed?: Maybe<Breed>;
  color: Scalars['String']['output'];
  commentCount: Scalars['Int']['output'];
  createdAt: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  images?: Maybe<Array<PetPostImage>>;
  isSterilized: Scalars['Boolean']['output'];
  isVaccinated: Scalars['Boolean']['output'];
  location: Location;
  lostPost?: Maybe<LostPost>;
  petName?: Maybe<Scalars['String']['output']>;
  postType: PostType;
  sex?: Maybe<PetSex>;
  size?: Maybe<PetSize>;
  updatedAt: Scalars['DateTime']['output'];
  user: User;
  yearOfBirth?: Maybe<Scalars['Int']['output']>;
};

export type PetPostDetails = {
  __typename?: 'PetPostDetails';
  canRequestAdoption?: Maybe<CanRequestAdoption>;
  petPost: PetPost;
};

export type PetPostImage = {
  __typename?: 'PetPostImage';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};

export enum PetSex {
  Female = 'FEMALE',
  Male = 'MALE'
}

export enum PetSize {
  ExtraLarge = 'EXTRA_LARGE',
  ExtraSmall = 'EXTRA_SMALL',
  Large = 'LARGE',
  Medium = 'MEDIUM',
  Small = 'SMALL'
}

export enum PetStayLocatioin {
  Garden = 'GARDEN',
  Indoor = 'INDOOR',
  Patio = 'PATIO'
}

export enum PostType {
  Adoption = 'ADOPTION',
  Lost = 'LOST'
}

export type Query = {
  __typename?: 'Query';
  adoptionRequest: AdoptionRequest;
  adoptionRequests: PaginatedAdoptionRequests;
  breeds: BreedsResponse;
  comments: PaginatedComments;
  me: User;
  notifications: PaginatedNotifications;
  petPostDetails: PetPostDetails;
  posts: PaginatedPosts;
  user: User;
};


export type QueryAdoptionRequestArgs = {
  adoptionRequestId: Scalars['ID']['input'];
};


export type QueryAdoptionRequestsArgs = {
  adoptionRequestType?: InputMaybe<AdoptionRequestType>;
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  requestStatus?: InputMaybe<AdoptionRequestStatus>;
};


export type QueryBreedsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  specie?: InputMaybe<Specie>;
};


export type QueryCommentsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  parentId?: InputMaybe<Scalars['ID']['input']>;
  petPostId: Scalars['ID']['input'];
};


export type QueryNotificationsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPetPostDetailsArgs = {
  id: Scalars['String']['input'];
};


export type QueryPostsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  postType?: InputMaybe<PostType>;
  userId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};

export type RegisterPushTokenInput = {
  pushToken: Scalars['String']['input'];
};

export type Shelter = {
  __typename?: 'Shelter';
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type ShelterInput = {
  description: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export enum Specie {
  Cat = 'CAT',
  Dog = 'DOG'
}

export type UpdateAdoptionRequestStatusInput = {
  requestId: Scalars['ID']['input'];
  status: AdoptionRequestStatus;
};

export type UpdateCommentInput = {
  content: Scalars['String']['input'];
};

export type UpdatePetPostInput = {
  breedId?: InputMaybe<Scalars['ID']['input']>;
  color?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isSterilized?: InputMaybe<Scalars['Boolean']['input']>;
  isVaccinated?: InputMaybe<Scalars['Boolean']['input']>;
  location?: InputMaybe<CreateLocationInput>;
  lostPost?: InputMaybe<LostPostInput>;
  petName?: InputMaybe<Scalars['String']['input']>;
  postType?: InputMaybe<PostType>;
  sex?: InputMaybe<PetSex>;
  size?: InputMaybe<PetSize>;
  yearOfBirth?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateProfileInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<CreateLocationInput>;
  person?: InputMaybe<PersonInput>;
  phone?: InputMaybe<Scalars['String']['input']>;
  shelter?: InputMaybe<ShelterInput>;
};

export type User = {
  __typename?: 'User';
  adoptionRequests?: Maybe<Array<AdoptionRequest>>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  location: Location;
  person?: Maybe<Person>;
  phone: Scalars['String']['output'];
  profileImageUrl?: Maybe<Scalars['String']['output']>;
  shelter?: Maybe<Shelter>;
};

export type CreateAdoptionRequestMutationVariables = Exact<{
  createAdoptionRequestInput: CreateAdoptionRequestInput;
}>;


export type CreateAdoptionRequestMutation = { __typename?: 'Mutation', createAdoptionRequest: { __typename?: 'AdoptionRequest', id: string, status: AdoptionRequestStatus } };

export type UpdateAdoptionRequestStatusMutationVariables = Exact<{
  updateAdoptionRequestStatusInput: UpdateAdoptionRequestStatusInput;
}>;


export type UpdateAdoptionRequestStatusMutation = { __typename?: 'Mutation', updateAdoptionRequestStatus: { __typename?: 'AdoptionRequest', id: string } };

export type AdoptionRequestQueryVariables = Exact<{
  adoptionRequestId: Scalars['ID']['input'];
}>;


export type AdoptionRequestQuery = { __typename?: 'Query', adoptionRequest: { __typename?: 'AdoptionRequest', id: string, status: AdoptionRequestStatus, housingType: HousingType, isOwned: boolean, allowsPets?: boolean | null, hasChildren: boolean, hasAllergies: boolean, allergyDetails?: string | null, hasOtherPets: boolean, otherPetsDetails?: string | null, petStayLocation: PetStayLocatioin, hoursAlone: number, acceptsFollowUpVisits: boolean, createdAt: string, travelPlan: string, requesterUser: { __typename?: 'User', id: string, email: string, phone: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null, location: { __typename?: 'Location', latitude: number, longitude: number } }, petPost: { __typename?: 'PetPost', petName?: string | null, yearOfBirth?: number | null, sex?: PetSex | null, size?: PetSize | null, description?: string | null, color: string, isSterilized: boolean, isVaccinated: boolean, images?: Array<{ __typename?: 'PetPostImage', url: string }> | null, user: { __typename?: 'User', email: string, phone: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null }, location: { __typename?: 'Location', latitude: number, longitude: number }, breed?: { __typename?: 'Breed', name: string, specie: Specie } | null } } };

export type AdoptionRequestsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  cursor?: InputMaybe<Scalars['String']['input']>;
  adoptionRequestType?: InputMaybe<AdoptionRequestType>;
  requestStatus?: InputMaybe<AdoptionRequestStatus>;
}>;


export type AdoptionRequestsQuery = { __typename?: 'Query', adoptionRequests: { __typename?: 'PaginatedAdoptionRequests', hasNextPage: boolean, cursor?: string | null, data: Array<{ __typename?: 'AdoptionRequest', id: string, status: AdoptionRequestStatus, createdAt: string, petPost: { __typename?: 'PetPost', petName?: string | null, yearOfBirth?: number | null, user: { __typename?: 'User', profileImageUrl?: string | null, id: string, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null }, breed?: { __typename?: 'Breed', name: string, specie: Specie } | null }, requesterUser: { __typename?: 'User', id: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null } }> } };

export type BreedsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  specie?: InputMaybe<Specie>;
}>;


export type BreedsQuery = { __typename?: 'Query', breeds: { __typename?: 'BreedsResponse', total: number, data: Array<{ __typename?: 'Breed', id: string, name: string, specie: Specie }> } };

export type CommentsQueryVariables = Exact<{
  petPostId: Scalars['ID']['input'];
  parentId?: InputMaybe<Scalars['ID']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  cursor?: InputMaybe<Scalars['String']['input']>;
}>;


export type CommentsQuery = { __typename?: 'Query', comments: { __typename?: 'PaginatedComments', cursor?: string | null, hasNextPage: boolean, data: Array<{ __typename?: 'CommentResponse', profileImageUrl?: string | null, userName: string, childrenCount: number, createdAt: string, userId: string, content: string, id: string }> } };

export type RemoveCommentMutationVariables = Exact<{
  removeCommentId: Scalars['ID']['input'];
}>;


export type RemoveCommentMutation = { __typename?: 'Mutation', removeComment: { __typename?: 'Comment', id: string } };

export type UpdateCommentMutationVariables = Exact<{
  updateCommentInput: UpdateCommentInput;
  commentId: Scalars['ID']['input'];
}>;


export type UpdateCommentMutation = { __typename?: 'Mutation', updateComment: { __typename?: 'Comment', id: string } };

export type CreateCommentMutationVariables = Exact<{
  createCommentInput: CreateCommentInput;
}>;


export type CreateCommentMutation = { __typename?: 'Mutation', createComment: { __typename?: 'CreateCommentResponse', success: boolean, message?: string | null } };

export type RegisterPushTokenMutationVariables = Exact<{
  registerPushTokenInput: RegisterPushTokenInput;
}>;


export type RegisterPushTokenMutation = { __typename?: 'Mutation', registerPushToken: { __typename?: 'User', id: string } };

export type NotificationsQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type NotificationsQuery = { __typename?: 'Query', notifications: { __typename?: 'PaginatedNotifications', hasNextPage: boolean, cursor?: string | null, data: Array<{ __typename?: 'Notification', title: string, body: string, id: string }> } };

export type CreatePostMutationVariables = Exact<{
  createPostInput: CreatePetPostInput;
}>;


export type CreatePostMutation = { __typename?: 'Mutation', createPost: { __typename?: 'PetPost', id: string, postType: PostType, petName?: string | null, yearOfBirth?: number | null, sex?: PetSex | null, size?: PetSize | null, description?: string | null, color: string, isSterilized: boolean, isVaccinated: boolean, commentCount: number, breed?: { __typename?: 'Breed', name: string, specie: Specie, id: string } | null, user: { __typename?: 'User', id: string }, location: { __typename?: 'Location', latitude: number, longitude: number }, images?: Array<{ __typename?: 'PetPostImage', url: string }> | null } };

export type RemovePostMutationVariables = Exact<{
  removePostId: Scalars['String']['input'];
}>;


export type RemovePostMutation = { __typename?: 'Mutation', removePost: { __typename?: 'PetPost', id: string } };

export type UpdatePostMutationVariables = Exact<{
  updatePostId: Scalars['ID']['input'];
  updatePostInput: UpdatePetPostInput;
}>;


export type UpdatePostMutation = { __typename?: 'Mutation', updatePost: { __typename?: 'PetPost', id: string, postType: PostType, petName?: string | null, yearOfBirth?: number | null, sex?: PetSex | null, size?: PetSize | null, description?: string | null, color: string, isSterilized: boolean, isVaccinated: boolean, commentCount: number, breed?: { __typename?: 'Breed', name: string, specie: Specie, id: string } | null, user: { __typename?: 'User', id: string }, location: { __typename?: 'Location', latitude: number, longitude: number }, images?: Array<{ __typename?: 'PetPostImage', url: string }> | null } };

export type PetPostDetailsQueryVariables = Exact<{
  petPostDetailsId: Scalars['String']['input'];
}>;


export type PetPostDetailsQuery = { __typename?: 'Query', petPostDetails: { __typename?: 'PetPostDetails', petPost: { __typename?: 'PetPost', id: string, postType: PostType, petName?: string | null, yearOfBirth?: number | null, sex?: PetSex | null, size?: PetSize | null, description?: string | null, color: string, isSterilized: boolean, isVaccinated: boolean, commentCount: number, breed?: { __typename?: 'Breed', name: string, specie: Specie, id: string } | null, user: { __typename?: 'User', id: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null }, location: { __typename?: 'Location', latitude: number, longitude: number }, images?: Array<{ __typename?: 'PetPostImage', url: string }> | null, lostPost?: { __typename?: 'LostPost', lastSeenDate: string, lastSeenTime: string, additionalInfo?: string | null, reward?: number | null } | null }, canRequestAdoption?: { __typename?: 'CanRequestAdoption', canRequest: boolean, reason?: string | null } | null } };

export type PostsQueryVariables = Exact<{
  postType?: InputMaybe<PostType>;
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  userId?: InputMaybe<Scalars['ID']['input']>;
}>;


export type PostsQuery = { __typename?: 'Query', posts: { __typename?: 'PaginatedPosts', hasNextPage: boolean, cursor?: string | null, data: Array<{ __typename?: 'PetPost', id: string, postType: PostType, petName?: string | null, yearOfBirth?: number | null, sex?: PetSex | null, size?: PetSize | null, description?: string | null, color: string, isSterilized: boolean, isVaccinated: boolean, commentCount: number, breed?: { __typename?: 'Breed', name: string, specie: Specie, id: string } | null, user: { __typename?: 'User', id: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null }, location: { __typename?: 'Location', latitude: number, longitude: number }, images?: Array<{ __typename?: 'PetPostImage', url: string }> | null, lostPost?: { __typename?: 'LostPost', lastSeenDate: string, lastSeenTime: string, additionalInfo?: string | null, reward?: number | null } | null }> } };

export type UpdateProfileMutationVariables = Exact<{
  updateProfileInput: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { __typename?: 'Mutation', updateProfile: { __typename?: 'User', id: string } };

export type UserQueryVariables = Exact<{
  userId: Scalars['ID']['input'];
}>;


export type UserQuery = { __typename?: 'Query', user: { __typename?: 'User', id: string, email: string, phone: string, profileImageUrl?: string | null, person?: { __typename?: 'Person', firstName: string, lastName: string } | null, shelter?: { __typename?: 'Shelter', name: string, description: string } | null, location: { __typename?: 'Location', latitude: number, longitude: number } } };


export const CreateAdoptionRequestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAdoptionRequest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createAdoptionRequestInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateAdoptionRequestInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createAdoptionRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createAdoptionRequestInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createAdoptionRequestInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode<CreateAdoptionRequestMutation, CreateAdoptionRequestMutationVariables>;
export const UpdateAdoptionRequestStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAdoptionRequestStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateAdoptionRequestStatusInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateAdoptionRequestStatusInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateAdoptionRequestStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateAdoptionRequestStatusInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateAdoptionRequestStatusInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UpdateAdoptionRequestStatusMutation, UpdateAdoptionRequestStatusMutationVariables>;
export const AdoptionRequestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdoptionRequest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"adoptionRequestId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adoptionRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"adoptionRequestId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"adoptionRequestId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"housingType"}},{"kind":"Field","name":{"kind":"Name","value":"isOwned"}},{"kind":"Field","name":{"kind":"Name","value":"allowsPets"}},{"kind":"Field","name":{"kind":"Name","value":"hasChildren"}},{"kind":"Field","name":{"kind":"Name","value":"hasAllergies"}},{"kind":"Field","name":{"kind":"Name","value":"allergyDetails"}},{"kind":"Field","name":{"kind":"Name","value":"hasOtherPets"}},{"kind":"Field","name":{"kind":"Name","value":"otherPetsDetails"}},{"kind":"Field","name":{"kind":"Name","value":"petStayLocation"}},{"kind":"Field","name":{"kind":"Name","value":"hoursAlone"}},{"kind":"Field","name":{"kind":"Name","value":"acceptsFollowUpVisits"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"requesterUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"petPost"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"sex"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}}]}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"isSterilized"}},{"kind":"Field","name":{"kind":"Name","value":"isVaccinated"}}]}},{"kind":"Field","name":{"kind":"Name","value":"travelPlan"}}]}}]}}]} as unknown as DocumentNode<AdoptionRequestQuery, AdoptionRequestQueryVariables>;
export const AdoptionRequestsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdoptionRequests"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"adoptionRequestType"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"AdoptionRequestType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"requestStatus"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"AdoptionRequestStatus"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adoptionRequests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"cursor"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}}},{"kind":"Argument","name":{"kind":"Name","value":"adoptionRequestType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"adoptionRequestType"}}},{"kind":"Argument","name":{"kind":"Name","value":"requestStatus"},"value":{"kind":"Variable","name":{"kind":"Name","value":"requestStatus"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"petPost"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"requesterUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"cursor"}}]}}]}}]} as unknown as DocumentNode<AdoptionRequestsQuery, AdoptionRequestsQueryVariables>;
export const BreedsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Breeds"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"search"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"specie"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Specie"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"breeds"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"search"},"value":{"kind":"Variable","name":{"kind":"Name","value":"search"}}},{"kind":"Argument","name":{"kind":"Name","value":"specie"},"value":{"kind":"Variable","name":{"kind":"Name","value":"specie"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<BreedsQuery, BreedsQueryVariables>;
export const CommentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Comments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"petPostId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"parentId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"petPostId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"petPostId"}}},{"kind":"Argument","name":{"kind":"Name","value":"parentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"parentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"cursor"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"userName"}},{"kind":"Field","name":{"kind":"Name","value":"childrenCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]} as unknown as DocumentNode<CommentsQuery, CommentsQueryVariables>;
export const RemoveCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"removeCommentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"removeCommentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<RemoveCommentMutation, RemoveCommentMutationVariables>;
export const UpdateCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateCommentInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateCommentInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"commentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateCommentInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateCommentInput"}}},{"kind":"Argument","name":{"kind":"Name","value":"commentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"commentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UpdateCommentMutation, UpdateCommentMutationVariables>;
export const CreateCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createCommentInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCommentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createCommentInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createCommentInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<CreateCommentMutation, CreateCommentMutationVariables>;
export const RegisterPushTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RegisterPushToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"registerPushTokenInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RegisterPushTokenInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"registerPushToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"registerPushTokenInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"registerPushTokenInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<RegisterPushTokenMutation, RegisterPushTokenMutationVariables>;
export const NotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Notifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"cursor"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"cursor"}}]}}]}}]} as unknown as DocumentNode<NotificationsQuery, NotificationsQueryVariables>;
export const CreatePostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createPostInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatePetPostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createPostInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createPostInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postType"}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sex"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"isSterilized"}},{"kind":"Field","name":{"kind":"Name","value":"isVaccinated"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}}]}}]}}]} as unknown as DocumentNode<CreatePostMutation, CreatePostMutationVariables>;
export const RemovePostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemovePost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"removePostId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removePost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"removePostId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<RemovePostMutation, RemovePostMutationVariables>;
export const UpdatePostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updatePostId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updatePostInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdatePetPostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updatePostId"}}},{"kind":"Argument","name":{"kind":"Name","value":"updatePostInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updatePostInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postType"}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sex"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"isSterilized"}},{"kind":"Field","name":{"kind":"Name","value":"isVaccinated"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}}]}}]}}]} as unknown as DocumentNode<UpdatePostMutation, UpdatePostMutationVariables>;
export const PetPostDetailsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PetPostDetails"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"petPostDetailsId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"petPostDetails"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"petPostDetailsId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"petPost"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postType"}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sex"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"isSterilized"}},{"kind":"Field","name":{"kind":"Name","value":"isVaccinated"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"lostPost"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lastSeenDate"}},{"kind":"Field","name":{"kind":"Name","value":"lastSeenTime"}},{"kind":"Field","name":{"kind":"Name","value":"additionalInfo"}},{"kind":"Field","name":{"kind":"Name","value":"reward"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"canRequestAdoption"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canRequest"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]}}]} as unknown as DocumentNode<PetPostDetailsQuery, PetPostDetailsQueryVariables>;
export const PostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Posts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postType"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PostType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"posts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"postType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postType"}}},{"kind":"Argument","name":{"kind":"Name","value":"cursor"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cursor"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postType"}},{"kind":"Field","name":{"kind":"Name","value":"petName"}},{"kind":"Field","name":{"kind":"Name","value":"yearOfBirth"}},{"kind":"Field","name":{"kind":"Name","value":"breed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"specie"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sex"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"isSterilized"}},{"kind":"Field","name":{"kind":"Name","value":"isVaccinated"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"lostPost"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lastSeenDate"}},{"kind":"Field","name":{"kind":"Name","value":"lastSeenTime"}},{"kind":"Field","name":{"kind":"Name","value":"additionalInfo"}},{"kind":"Field","name":{"kind":"Name","value":"reward"}}]}}]}}]}}]}}]} as unknown as DocumentNode<PostsQuery, PostsQueryVariables>;
export const UpdateProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateProfileInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateProfileInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProfile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateProfileInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateProfileInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UpdateProfileMutation, UpdateProfileMutationVariables>;
export const UserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"User"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"profileImageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"person"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"shelter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}}]}}]}}]} as unknown as DocumentNode<UserQuery, UserQueryVariables>;