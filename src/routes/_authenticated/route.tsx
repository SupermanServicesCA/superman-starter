import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Clock, LogOut } from 'lucide-react'
import { useAuth, useProfile } from '@/context/auth-context'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedRoute,
})

function AuthenticatedRoute() {
  const { isLoaded, isSignedIn, signOut } = useAuth()
  const { profile, role, isApproved, isLoading: profileLoading } = useProfile()
  const navigate = useNavigate()
  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate({ to: '/sign-in' })
    }
  }, [isLoaded, isSignedIn, navigate])

  if (!isLoaded) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <div className='text-lg'>Loading...</div>
      </div>
    )
  }

  if (!isSignedIn) {
    return null
  }

  if (profileLoading || (!profile && isSignedIn)) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <div className='text-lg'>Loading profile...</div>
      </div>
    )
  }

  if (!isApproved || role === 'guest') {
    return <PendingApprovalScreen email={profile?.email} onSignOut={signOut} />
  }

  return <AuthenticatedLayout />
}

function PendingApprovalScreen({
  email,
  onSignOut,
}: {
  email?: string
  onSignOut: () => Promise<void>
}) {
  const navigate = useNavigate()

  async function handleSignOut() {
    await onSignOut()
    navigate({ to: '/sign-in', replace: true })
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-muted/20 px-4'>
      <Card className='w-full max-w-md text-center'>
        <CardHeader>
          <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100'>
            <Clock className='h-8 w-8 text-amber-600' />
          </div>
          <CardTitle className='text-2xl'>Welcome</CardTitle>
          <CardDescription className='text-base'>
            Your account is pending approval
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <p className='text-muted-foreground'>
            Thank you for signing up. An administrator will review and approve
            your account shortly.
          </p>

          {email && (
            <div className='rounded-lg bg-muted p-4'>
              <p className='text-sm text-muted-foreground'>Signed in as</p>
              <p className='font-medium'>{email}</p>
            </div>
          )}

          <Button
            variant='outline'
            className='w-full'
            onClick={handleSignOut}
          >
            <LogOut className='h-4 w-4' />
            Sign out
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
