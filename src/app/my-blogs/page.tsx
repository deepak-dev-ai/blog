"use client";
import gqlClient from "@/services/gql";
import { useEffect, useState } from "react";
import { blog } from "../../../generated/prisma";
import { gql } from "graphql-request";
import BlogCard from "@/components/blogCard";

const CURRENT_USER_BLOGS = gql`
  query CurrentUser {
    currentUserBlogs {
      id
      imageUrl
      title
      content
    }
  }
`;

export default function MyBlogsPage() {
  const [userBlogs, setUserBlogs] = useState<blog[]>([]);

  useEffect(() => {
    async function getCurrentUserBlogs() {
      try {
        const data: {
          currentUserBlogs: blog[];
        } = await gqlClient.request(CURRENT_USER_BLOGS);
        if (data?.currentUserBlogs) {
          setUserBlogs(data?.currentUserBlogs);
        }
      } catch (err) {
        alert("something went wrong");
      }
    }
    getCurrentUserBlogs();
  }, []);

  return (
    <main>
      {userBlogs.map((blog) => {
        return <BlogCard key={blog.id} blog={blog} />;
      })}
    </main>
  );
}
