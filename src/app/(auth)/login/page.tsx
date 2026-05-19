

"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { loginSchema, logintype } from './login.schema'
import { useRouter } from 'next/navigation'
import { loginaction } from './login.action'
import {signIn} from "next-auth/react"




export default function page() {


  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema)

  })

  const router = useRouter();


  async function handelsignup(values:logintype) {



signIn("credentials",{...values,redirect:true,callbackUrl:"/"})





  //  const loginupaction= await loginaction(values)


    // if (loginupaction) {
    //   toast.success("logged in sucessfully", {
    //     richColors: true,
    //     position: "top-center"
    //   })

    //   router.push("/")

    // }

    // else {
    //   toast.error("you failed to logged in", {
    //     richColors: true,
    //     position: "top-center"
    //   })
    // }


  }


  return (
    <div className='w-10/12 mx-auto bg-sky-300 p-3 '>

      <h1>create your account</h1>

      <form onSubmit={form.handleSubmit(handelsignup)}>
       



        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="enter your email"
                autoComplete="off"
                type='email'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />


        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>password</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="enter your password"
                autoComplete="off"
                type='password'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />


        <Button className='w-full text-3xl bg-black text-white rounded-4xl p-2 cursor-pointer mt-4'>Login now </Button>


      </form>



    </div>
  )
}
