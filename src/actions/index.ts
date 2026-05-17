import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  ping: defineAction({
    input: z.void(),
    handler: () => "pong",
  }),
};
