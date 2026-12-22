import type { ImageMetadata } from "astro";
import antonWeir from "@/assets/authors/anton-weir.jpg";
import helenStroud from "@/assets/authors/helen-stroud.jpg";
import naomiArai from "@/assets/authors/naomi-arai.jpg";

export interface Author {
  /** What a post's `author` field refers to, and the URL: `/authors/<slug>/`. */
  slug: string;
  name: string;
  role: string;
  /** One line, shown under the author's name on articles and cards. */
  bio: string;
  /** The standfirst on the author's page. */
  longBio: string;
  avatar: ImageMetadata;
}

export const authors = [
  {
    slug: "helen-stroud",
    name: "Helen Stroud",
    role: "Editor",
    bio: "Edits the magazine, answers the letters, and keeps a file of lines she had to cut.",
    longBio:
      "Helen Stroud edited two small print quarterlies before starting Quiet Pages. She writes about writing, reads every submission aloud, and answers the letters herself, eventually.",
    avatar: helenStroud,
  },
  {
    slug: "anton-weir",
    name: "Anton Weir",
    role: "Contributing writer",
    bio: "Builds software for writers and has strong feelings about line length.",
    longBio:
      "Anton Weir makes writing tools with a team of four. He covers typography, interfaces, and the parts of software nobody notices until they break.",
    avatar: antonWeir,
  },
  {
    slug: "naomi-arai",
    name: "Naomi Arai",
    role: "Contributing photographer",
    bio: "Photographs coasts, workshops, and weather, usually very early in the morning.",
    longBio:
      "Naomi Arai photographs working harbours and the people who mend things. She keeps a notebook on every trip, and most of her essays begin there.",
    avatar: naomiArai,
  },
] as const satisfies readonly Author[];
