import prismaClient from "@/services/prisma";
import { cookies } from "next/headers";

export async function SignUpUser(
  x: any,
  args: {
    name: string;
    email: string;
    password: string;
  }
) {
  try {
    await prismaClient.user.create({
      data: args,
    });
    return true;
  } catch (err) {
    return false;
  }
}

export async function LoginUser(
  x: any,
  args: {
    email: string;
    password: string;
  }
) {
  const cookieToStore = await cookies();
  try {
    const user = await prismaClient.user.findUnique({
      where: {
        email: args.email,
      },
    });
    if (user?.password === args.password) {
      cookieToStore.set("token", user.id);
      return true;
    } else {
      return false;
    }
  } catch (err) {
    return false;
  }
}
