import {
  GraphQLFloat,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { UUIDType } from './uuid.js';
import { GraphQLContext } from '../context.js';
import { Post, Profile } from '@prisma/client';
import {} from './memberType.js';
import { profileType } from './profile.js';
import { postType } from './post.js';

export interface User {
  id: string;
  name: string;
  balance: number;
  profile: Profile;
  posts: Post[];
  userSubscribedTo: User[];
  subscribedToUser: User[];
}

export const userType: GraphQLObjectType<User, GraphQLContext> = new GraphQLObjectType<
  User,
  GraphQLContext
>({
  name: 'User',
  fields: () => ({
    id: { type: new GraphQLNonNull(UUIDType) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    balance: { type: new GraphQLNonNull(GraphQLFloat) },
    profile: { type: profileType },
    posts: { type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(postType))) },

    userSubscribedTo: {
      type: new GraphQLList(new GraphQLNonNull(userType)),
      resolve: async (parent, _args, ctx) => {
        const subs = await ctx.prisma.subscribersOnAuthors.findMany({
          where: { subscriberId: parent.id },
          include: { author: true },
        });
        return subs.map((sub) => sub.author);
      },
    },

    subscribedToUser: {
      type: new GraphQLList(new GraphQLNonNull(userType)),
      resolve: async (parent, _args, ctx) => {
        const subs = await ctx.prisma.subscribersOnAuthors.findMany({
          where: { authorId: parent.id },
          include: { subscriber: true },
        });
        return subs.map((sub) => sub.subscriber);
      },
    },
  }),
});
