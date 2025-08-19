import GetUserFromCookies from "@/services/helper";
import prismaClient from "@/services/prisma";

export async function getBlogs() {
  return prismaClient.blog.findMany();
}
export async function getBlogByID(x: any, args: any) {
  return await prismaClient.blog.findUnique({
    where: {
      id: args.id,
    },
  });
}

export async function getBlogByQuery(x: any, args: { q: string }) {
  const Query = args?.q || "";
  return await prismaClient.blog.findMany({
    where: {
      title: {
        contains: Query,
        mode: "insensitive",
      },
    },
  });
}

export async function CreateBlog(
  x: any,
  args: {
    title: string;
    content: string;
    imageUrl: string;
  }
) {
  const user = await GetUserFromCookies();
  if (!user) {
    return null;
  }
  const dataToSave = {
    title: args.title,
    content: args.content,
    imageUrl: args.imageUrl,
    user_id: user.id,
  };
  try {
    const blog = await prismaClient.blog.create({
      data: dataToSave,
    });
    return blog;
  } catch (err) {
    return null;
  }
}
export async function DeleteBlog(x: any, args: Promise<{ id: string }>) {
  const { id } = await args;
  try {
    await prismaClient.blog.delete({
      where: {
        id,
      },
    });
    return true;
  } catch (err) {
    return false;
  }
}

export async function UpdateBlog(
  x: any,
  args: {
    id: string;
    title?: string;
    content?: string;
    imageUrl?: string;
  }
) {
  const dataToUpdate = {
    title: args.title,
    content: args.content,
    imageUrl: args.imageUrl,
  };
  try {
    await prismaClient.blog.update({
      where: {
        id: args.id,
      },
      data: dataToUpdate,
    });
    return true;
  } catch (err) {
    return false;
  }
}

export async function currentUserBlogs() {
  try {
    const user = await GetUserFromCookies();
    if (!user) return [];
    const blogs = prismaClient.blog.findMany({
      where: {
        user_id: user.id,
      },
    });
    return blogs;
  } catch (err) {
    console.log(err);
  }
}
