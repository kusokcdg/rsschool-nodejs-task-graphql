import { GraphQLList, GraphQLObjectType } from 'graphql';
import { GraphQLContext } from './context.js';
import { postType } from './types/post.js';
import { memberTypeType } from './types/memberType.js';
import { profileType } from './types/profile.js';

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
  }),
});
