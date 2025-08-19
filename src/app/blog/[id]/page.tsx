import gqlClient from "@/services/gql";
import { gql } from "graphql-request";
import { blog } from "../../../../generated/prisma";
import BlogCard from "@/components/blogCard";

const GET_BLOG = gql`
  query Query($blogId: String!) {
    blog(id: $blogId) {
      id
      title
      content
      imageUrl
    }
  }
`;

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { blog }: { blog: blog } = await gqlClient.request(GET_BLOG, {
    blogId: id,
  });

  return (
    <div>
      <BlogCard key={blog.id} blog={blog} />
    </div>
  );
}
