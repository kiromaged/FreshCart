

"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signupSchema, signuptype } from './signup.schema'
import { useRouter } from 'next/navigation'




export default function page() {


  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
    },
    resolver: zodResolver(signupSchema)

  })

  const router = useRouter();


  async function handelsignup(values:signuptype) {

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {


      body: JSON.stringify(values),

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      }
    })

    const finalres = await res.json()

    console.log("finalres", finalres);


    if (res.ok) {
      toast.success("you signed up sucessfully", {
        richColors: true,
        position: "top-center"
      })

      router.push("/login")

    }

    else {
      toast.error("you failed to signed up", {
        richColors: true,
        position: "top-center"
      })
    }


  }


  return (
    <div className='w-10/12 mx-auto bg-sky-300 p-3 '>

      <h1>create your account</h1>

      <form onSubmit={form.handleSubmit(handelsignup)}>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Name</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="enter your full name"
                autoComplete="off"
                type='text'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />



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



        <Controller
          name="rePassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>renter password</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="renter your password"
                autoComplete="off"
                type='password'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />


        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>phone number</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="enter your phone"
                autoComplete="off"
                type='tel'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />


        <Button className='w-full text-3xl bg-black text-white rounded-4xl p-2 cursor-pointer mt-4'>sign up</Button>


      </form>



    </div>
  )
}
