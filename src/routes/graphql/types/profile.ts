import { GraphQLBoolean, GraphQLInt, GraphQLNonNull, GraphQLObjectType } from 'graphql';
import { UUIDType } from './uuid.js';
import { GraphQLContext } from '../context.js';
import { MemberType } from '@prisma/client';
import { memberTypeType } from './memberType.js';

interface Profile {
  id: string;
  isMale: boolean;
  yearOfBirth: number;
  memberType: MemberType;
}

export const profileType = new GraphQLObjectType<Profile, GraphQLContext>({
  name: 'Profile',
  fields: () => ({
    id: { type: new GraphQLNonNull(UUIDType) },
    isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
    yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
    memberType: { type: new GraphQLNonNull(memberTypeType) },
  }),
});
