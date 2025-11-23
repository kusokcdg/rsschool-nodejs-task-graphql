import { GraphQLList, GraphQLObjectType } from 'graphql';
import { GraphQLContext } from './context.js';
import { postType } from './types/post.js';
import { memberTypeType } from './types/memberType.js';
import { profileType } from './types/profile.js';
import { userType } from './types/user.js';

export const queryType = new GraphQLObjectType<unknown, GraphQLContext>({
  name: 'Query',
  fields: () => ({
    posts: {
      type: new GraphQLList(postType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.post.findMany();
      },
    },
    memberTypes: {
      type: new GraphQLList(memberTypeType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.memberType.findMany();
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
    users: {
      type: new GraphQLList(userType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.user.findMany({
          include: {
            posts: true,
            profile: true,
            subscribedToUser: true,
            userSubscribedTo: true,
          },
        });
      },
    },
  }),
});
