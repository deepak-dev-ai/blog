import { gql } from "graphql-tag";

const typeDefs = gql`
  type Query {
    blog(id: String!): Blog
    blogs(q: String): [Blog]
    currentUser: User
    currentUserBlogs: [Blog]
  }
  type Mutation {
    CreateBlog(title: String!, content: String!, imageUrl: String): Blog
    DeleteBlog(id: String!): Boolean!
    UpdateBlog(
      id: String!
      title: String
      content: String
      imageUrl: String
    ): Boolean!
    SignUpUser(name: String!, email: String!, password: String!): Boolean!
    LoginUser(email: String!, password: String!): Boolean!
  }

  type Blog {
    id: String
    title: String
    content: String
    imageUrl: String
  }

  type User {
    id: String
    name: String
    email: String
  }
`;
export default typeDefs;
