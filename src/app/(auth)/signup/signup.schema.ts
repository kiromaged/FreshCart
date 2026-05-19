
import * as zod from 'zod'

export const signupSchema=zod.object({
    name:zod.string("enter your name").nonempty(),
    email:zod.email("enter valid email"),
    password:zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,"Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
    rePassword:zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,"Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
    phone:zod.string()
  }).refine(function(params){

    return params.password===params.rePassword

  },{error:"the password and the repassword are not the same",
    path:["rePassword"]
  }
)
export type signuptype=zod.infer<typeof signupSchema >