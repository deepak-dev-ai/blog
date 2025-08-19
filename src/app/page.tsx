import gqlClient from "@/services/gql";
import { gql } from "graphql-request";
import { blog } from "../../generated/prisma";
import BlogCard from "@/components/blogCard";

const GET_BLOGS = gql`
  query Blog {
    blogs {
      id
      title
      content
      imageUrl
    }
  }
`;

export default async function Home() {
  const data: { blogs: blog[] } = await gqlClient.request(GET_BLOGS);

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </main>
  );
}
