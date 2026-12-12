import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(async (request) => {
  const auth = await getAuth();
  return auth.handler(request);
});

export const { GET, POST } = handler;
