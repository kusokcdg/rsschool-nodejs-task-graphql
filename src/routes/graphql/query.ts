import { GraphQLList, GraphQLObjectType } from 'graphql';
import { GraphQLContext } from './context.js';
import { postType } from './types/post.js';

export const queryType = new GraphQLObjectType<unknown, GraphQLContext>({
  name: 'Query',
  fields: () => ({
    posts: {
      type: new GraphQLList(postType),
      resolve: (_source, _args, ctx) => {
        return ctx.prisma.post.findMany();
      },
    },
  }),
});
