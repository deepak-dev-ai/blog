"use client";
import Link from "next/link";
import { blog } from "../../generated/prisma";
import { gql } from "graphql-request";
import gqlClient from "@/services/gql";
import EditBlog from "./buttons/edit-blog-btn";

const DELETE_BLOG = gql`
  mutation DeleteBlog($deleteBlogId: String!) {
    DeleteBlog(id: $deleteBlogId)
  }
`;

export default function BlogCard({ blog }: { blog: blog }) {
  async function handleDelete() {
    await gqlClient.request(DELETE_BLOG, {
      deleteBlogId: blog.id,
    });
    if (true) {
      alert("deleted");
    }
  }

  return (
    <div
      key={blog.id}
      className=" border rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      <Link href={`/blog/${blog.id}`}>
        <img
          src={blog?.imageUrl || "/placeholder.png"}
          alt={blog.title}
          className="w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <h1 className="font-bold text-lg capitalize mb-2">{blog.title}</h1>
        <p className="text-gray-600 text-sm flex-grow line-clamp-3">
          {blog.content}
        </p>

        <div className="flex justify-between mt-4">
          <EditBlog blog={blog} />
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 transition-colors duration-200"
          >
            delete
          </button>
        </div>
      </div>
    </div>
  );
}
