import { GraphQLList, GraphQLNonNull, GraphQLObjectType } from 'graphql';
import { GraphQLContext } from './context.js';
import { postType } from './types/post.js';
import { memberTypeType } from './types/memberType.js';
import { profileType } from './types/profile.js';
import { userType } from './types/user.js';
import { memberTypeIdEnum } from './types/memberTypeId.js';
import { UUIDType } from './types/uuid.js';
export const queryType = new GraphQLObjectType<unknown, GraphQLContext>({
  name: 'Query',
  fields: () => ({
    posts: {
      type: new GraphQLList(postType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.post.findMany();
      },
    },
    post: {
      type: postType,
      args: {
        id: {
          type: new GraphQLNonNull(UUIDType),
        },
      },
      resolve: (_src, arg: { id: string }, ctx) => {
        return ctx.prisma.post.findUnique({
          where: { id: arg.id },
        });
      },
    },
    memberTypes: {
      type: new GraphQLList(memberTypeType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.memberType.findMany();
      },
    },
    memberType: {
      type: memberTypeType,
      args: {
        id: { type: new GraphQLNonNull(memberTypeIdEnum) },
      },
      resolve: (_src, arg: { id: string }, ctx) => {
        return ctx.prisma.memberType.findUnique({
          where: { id: arg.id },
        });
      },
    },
    profiles: {
      type: new GraphQLList(profileType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.profile.findMany({
          include: { memberType: true },
        });
      },
    },
    profile: {
      type: profileType,
      args: {
        id: {
          type: new GraphQLNonNull(UUIDType),
        },
      },
      resolve: (_src, arg: { id: string }, ctx) => {
        return ctx.prisma.profile.findUnique({
          where: { id: arg.id },
          include: { memberType: true },
        });
      },
    },
    users: {
      type: new GraphQLList(userType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.user.findMany({
          include: {
            posts: true,
            profile: {
              include: { memberType: true },
            },
            subscribedToUser: true,
            userSubscribedTo: true,
          },
        });
      },
    },
    user: {
      type: userType,
      args: {
        id: {
          type: new GraphQLNonNull(UUIDType),
        },
      },
      resolve: (_src, arg: { id: string }, ctx) => {
        return ctx.prisma.user.findUnique({
          where: { id: arg.id },
          include: {
            posts: true,
            profile: {
              include: { memberType: true },
            },
            userSubscribedTo: true,
            subscribedToUser: true,
          },
        });
      },
    },
  }),
});
