"use server";

import { auth } from "@/auth";
import { parseServerActionResponse } from "@/lib/utils";
import slugify from "slugify";
import { dummyStartups } from "./dummy-data";

export const createPitch = async (
  state: any,
  form: FormData,
  pitch: string,
) => {
  const session = await auth();

  if (!session)
    return parseServerActionResponse({
      error: "Not signed in",
      status: "ERROR",
    });

  const { title, description, category, link } = Object.fromEntries(
    Array.from(form).filter(([key]) => key !== "pitch"),
  );

  const slug = slugify(title as string, { lower: true, strict: true });

  try {    // In a real application, this would be a database operation
    // For now, we'll just simulate success
    const newStartup = {
      id: Math.random().toString(36).substr(2, 9),
      title: title as string,
      description: description as string,
      category: category as string,
      image: link as string,
      slug,
      author: {
        id: session.id,
        name: session.user?.name || "Anonymous",
        image: session.user?.image || "https://picsum.photos/200/200"
      },
      _createdAt: new Date().toISOString(),
      pitch
    };

    return parseServerActionResponse({
      ...newStartup,
      error: "",
      status: "SUCCESS",
    });
  } catch (error) {
    console.log(error);

    return parseServerActionResponse({
      error: JSON.stringify(error),
      status: "ERROR",
    });
  }
};

export const getStartupById = (id: string) => {
  return dummyStartups.find(startup => startup.id === id);
};

export const getStartupBySlug = (slug: string) => {
  return dummyStartups.find(startup => startup.slug === slug);
};

export const getAllStartups = () => {
  return dummyStartups;
};

export const getStartupsByAuthor = (authorId: string) => {
  return dummyStartups.filter(startup => startup.author.id === authorId);
};

export const getStartupsByCategory = (category: string) => {
  return dummyStartups.filter(startup => 
    startup.category.toLowerCase() === category.toLowerCase()
  );
};
