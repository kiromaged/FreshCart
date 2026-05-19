import { nextauthconfig } from "@/lib/auth.config";
import NextAuth from "next-auth"

const handler = NextAuth(nextauthconfig);

export { handler as GET, handler as POST }