import { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials";

import CredentialsProvider from 'next-auth/providers/credentials';



export const nextauthconfig: NextAuthOptions = {


    callbacks: {
        jwt(params) {

            if (params.user) {


                params.token.realToken = params.user.realToken;

                console.log("JWT:", params)
            }

            return params.token
        },
        session(params) {

            console.log("Session:", params)

            return params.session
        }
    },


    providers: [
        Credentials(

            {
                name: "fresh cart",
                credentials: {
                    email: {},
                    password: {}
                },


                async authorize(credentials) {

                    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {


                        body: JSON.stringify(credentials),

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        }
                    })

                    const finalres = await res.json();


                    if (res.ok) {

                        return {
                            name: finalres.user.name,
                            email: finalres.user.email,
                            realToken: finalres.token


                        }
                    } else {
                        return null;
                    }

                }
            })

    ],
    pages: {

        signIn: "/login"
    }

}
