
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";
export async function getMyToken() {

const mycookie = await cookies()
const tokenFromMycookie = mycookie.get("next-auth.session-token")?.value 
console.log("token from cookie:", tokenFromMycookie);
const tokenAfterDecodied= await decode( {token : tokenFromMycookie ,secret: process.env.NEXTAUTH_SECRET!} )

console.log("decoded token:", tokenAfterDecodied);
console.log("real token:", tokenAfterDecodied?.realToken);

return tokenAfterDecodied.realToken;

}
