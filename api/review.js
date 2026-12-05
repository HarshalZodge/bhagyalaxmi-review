import { POST } from "../lib/review.mjs";
export default {
  fetch(request) {
    if (request.method !== "POST") return new Response(null,{status:405,headers:{Allow:"POST"}});
    const headers = new Headers(request.headers);
    headers.set("cf-connecting-ip", headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "local");
    return POST(new Request(request,{headers}),process.env);
  }
};
