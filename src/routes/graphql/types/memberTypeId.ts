import { GraphQLEnumType } from 'graphql';

export enum MemberTypeId {
  BASIC = 'BASIC',
  BUSINESS = 'BUSINESS',
}

export const memberTypeIdEnum = new GraphQLEnumType({
  name: 'MemberTypeId',
  values: Object.fromEntries(
    Object.values(MemberTypeId).map((value) => [value, { value }]),
  ),
});
