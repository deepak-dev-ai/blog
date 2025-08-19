"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import gqlClient from "@/services/gql";
import { gql } from "graphql-request";
import { FormEvent, useState } from "react";
import { blog } from "../../../generated/prisma";

const UPDATE_BLOG = gql`
  mutation UpdateBlog(
    $updateBlogId: String!
    $title: String
    $content: String
    $imageUrl: String
  ) {
    UpdateBlog(
      id: $updateBlogId
      title: $title
      content: $content
      imageUrl: $imageUrl
    )
  }
`;

export default function EditBlog({ blog }: { blog: blog }) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [imageUrl, setImageUrl] = useState(blog.imageUrl || "");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const blogData: {
        UpdateBlog: boolean;
      } = await gqlClient.request(UPDATE_BLOG, {
        updateBlogId: blog.id,
        title,
        content,
        imageUrl,
      });
      if (blogData?.UpdateBlog) {
        alert("Updated");
      } else {
        alert("Failed");
      }
    } catch (err) {
      alert("something went wrong");
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit your blog</DialogTitle>
          <DialogDescription>
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label>Blog Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="grid gap-3">
              <Label>Blog Content</Label>
              <Input
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label>Image (optional)</Label>
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="mt-5">
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
