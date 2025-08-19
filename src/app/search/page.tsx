import gqlClient from "@/services/gql";
import { gql } from "graphql-request";
import { blog } from "../../../generated/prisma";
import BlogCard from "@/components/blogCard";

const SEARCH_QUERY = gql`
  query Blogs($q: String) {
    blogs(q: $q) {
      id
      title
      content
      imageUrl
    }
  }
`;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const data: {
    blogs: blog[];
  } = await gqlClient.request(SEARCH_QUERY, {
    q: q,
  });

  return (
    <div>
      {data.blogs.map((blog) => {
        return <BlogCard key={blog.id} blog={blog} />;
      })}
    </div>
  );
}
