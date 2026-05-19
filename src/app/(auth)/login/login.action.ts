"use server"

import { cookies } from "next/headers";
import { logintype } from "./login.schema";

export async function loginaction(values:logintype) {

     const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {


      body: JSON.stringify(values),

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      }
    })

    const finalres = await res.json()

    console.log("finalres", finalres);

    const mycookies= await cookies()

    mycookies.set("token",finalres.token,{
        httpOnly:true,
        secure:true,
        sameSite:"strict",
        maxAge:60 * 60 * 12
    })

    return res.ok
}