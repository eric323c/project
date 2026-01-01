export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/discover",
    "/matches",
    "/chat/:path*",
    "/profile",
    "/settings",
    "/admin",
  ],
};
