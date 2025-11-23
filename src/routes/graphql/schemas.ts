import { Type } from '@fastify/type-provider-typebox';
import { GraphQLSchema } from 'graphql';
import { queryType } from './query.js';
import { postType } from './types/post.js';
import { memberTypeType } from './types/memberType.js';
import { profileType } from './types/profile.js';
import { userType } from './types/user.js';

export const gqlResponseSchema = Type.Partial(
  Type.Object({
    data: Type.Any(),
    errors: Type.Any(),
  }),
);

export const createGqlResponseSchema = {
  body: Type.Object(
    {
      query: Type.String(),
      variables: Type.Optional(Type.Record(Type.String(), Type.Any())),
    },
    {
      additionalProperties: false,
    },
  ),
};

export const schema: GraphQLSchema = new GraphQLSchema({
  query: queryType,
  types: [postType, memberTypeType, profileType, userType],
});
