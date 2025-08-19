import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
export { handler as GET, handler as POST };

import {
  CreateBlog,
  currentUserBlogs,
  DeleteBlog,
  getBlogByID,
  getBlogByQuery,
  UpdateBlog,
} from "../resolvers/blog";

import typeDefs from "../typeDefs";
import GetUserFromCookies from "@/services/helper";
import { LoginUser, SignUpUser } from "../resolvers/user";

const resolvers = {
  Query: {
    blog: getBlogByID,
    blogs: getBlogByQuery,
    currentUser: GetUserFromCookies,
    currentUserBlogs,
  },
  Mutation: {
    CreateBlog,
    DeleteBlog,
    UpdateBlog,
    LoginUser,
    SignUpUser,
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});
const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => ({ req }),
});
//use ! to make any fields compulsory, if there is even one field which have null value it will through an error
