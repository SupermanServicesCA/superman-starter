import { useState, useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Loader2, LogIn, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { signInWithEmail } from '@/lib/auth'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/password-input'

const formSchema = z.object({
  email: z
    .string()
    .min(1, 'Please enter your email')
    .email('Please enter a valid email'),
  password: z
    .string()
    .min(1, 'Please enter your password')
    .min(6, 'Password must be at least 6 characters'),
})

type FormData = z.infer<typeof formSchema>

export const Route = createFileRoute('/(auth)/sign-in')({
  component: SignInPage,
})

function SignInPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [emailConfirmed, setEmailConfirmed] = useState(false)
  const navigate = useNavigate()

  const searchParams = new URLSearchParams(window.location.search)
  const redirect = searchParams.get('redirect')

  useEffect(() => {
    const hash = window.location.hash
    if (
      hash.includes('access_token') ||
      hash.includes('type=signup') ||
      hash.includes('type=recovery')
    ) {
      setEmailConfirmed(true)
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [])

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(data: FormData) {
    setIsLoading(true)

    try {
      await signInWithEmail(data.email, data.password)
      toast.success('Signed in successfully')
      navigate({ to: redirect || '/', replace: true })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to sign in'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-muted/20 px-4'>
      <Card className='w-full max-w-md'>
        <CardHeader className='text-center'>
          <CardTitle className='text-2xl'>Welcome back</CardTitle>
          <CardDescription>
            Enter your credentials to sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {emailConfirmed && (
            <Alert className='mb-4 border-green-200 bg-green-50 text-green-800'>
              <CheckCircle className='h-4 w-4 text-green-600' />
              <AlertDescription>
                Email confirmed successfully. Please sign in to continue.
              </AlertDescription>
            </Alert>
          )}
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className='grid gap-4'
            >
              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type='email'
                        placeholder='name@example.com'
                        autoComplete='email'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='password'
                render={({ field }) => (
                  <FormItem>
                    <div className='flex items-center justify-between'>
                      <FormLabel>Password</FormLabel>
                      <Link
                        to='/forgot-password'
                        className='text-sm text-muted-foreground hover:text-primary'
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <FormControl>
                      <PasswordInput
                        placeholder='Enter your password'
                        autoComplete='current-password'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type='submit' className='w-full' disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className='h-4 w-4 animate-spin' />
                ) : (
                  <LogIn className='h-4 w-4' />
                )}
                Sign in
              </Button>
            </form>
          </Form>

          <p className='mt-6 text-center text-sm text-muted-foreground'>
            Don't have an account?{' '}
            <Link
              to='/sign-up'
              className='font-medium text-primary hover:underline'
            >
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
