import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from 'react'
import type { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { getProfile, signOut as authSignOut } from '@/lib/auth'
import type { Profile, UserRole } from '@/types/auth'

// ============================================================================
// Types
// ============================================================================

interface AuthContextType {
  session: Session | null
  user: User | null
  profile: Profile | null
  isLoading: boolean
  isProfileLoading: boolean
  isAuthenticated: boolean
  isApproved: boolean
  role: UserRole | null
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

interface AuthProviderProps {
  children: React.ReactNode
}

// ============================================================================
// Context
// ============================================================================

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// ============================================================================
// Provider
// ============================================================================

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isProfileLoading, setIsProfileLoading] = useState(false)

  const fetchingProfileRef = useRef<string | null>(null)

  const fetchProfile = useCallback(async (userId: string) => {
    if (fetchingProfileRef.current === userId) return

    fetchingProfileRef.current = userId
    setIsProfileLoading(true)

    try {
      const profileData = await getProfile(userId)
      setProfile(profileData)
    } catch {
      setProfile(null)
    } finally {
      setIsProfileLoading(false)
      fetchingProfileRef.current = null
    }
  }, [])

  const refreshProfile = useCallback(async () => {
    if (user?.id) {
      fetchingProfileRef.current = null
      await fetchProfile(user.id)
    }
  }, [user?.id, fetchProfile])

  const signOut = useCallback(async () => {
    await authSignOut()
    setSession(null)
    setUser(null)
    setProfile(null)
  }, [])

  useEffect(() => {
    let mounted = true

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return

      setSession(newSession)
      setUser(newSession?.user ?? null)
      setIsLoading(false)

      if (newSession?.user) {
        fetchProfile(newSession.user.id)
      } else {
        setProfile(null)
      }
    })

    void supabase.auth
      .getSession()
      .then(({ data: { session: initialSession } }) => {
        if (!initialSession && mounted) {
          setIsLoading(false)
        }
        return undefined
      })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [fetchProfile])

  const isAuthenticated = !!session && !!user
  const role = profile?.role ?? null
  const isApproved = role !== null && role !== 'guest'

  const value = useMemo(
    () => ({
      session,
      user,
      profile,
      isLoading,
      isProfileLoading,
      isAuthenticated,
      isApproved,
      role,
      signOut,
      refreshProfile,
    }),
    [
      session,
      user,
      profile,
      isLoading,
      isProfileLoading,
      isAuthenticated,
      isApproved,
      role,
      signOut,
      refreshProfile,
    ]
  )

  return <AuthContext value={value}>{children}</AuthContext>
}

// ============================================================================
// Hooks
// ============================================================================

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

export function useAuth() {
  const { isLoading, isAuthenticated, user, signOut } = useAuthContext()

  return {
    isLoaded: !isLoading,
    isSignedIn: isAuthenticated,
    userId: user?.id ?? null,
    signOut,
  }
}

export function useUser() {
  const { isLoading, user, profile } = useAuthContext()

  const userData = useMemo(() => {
    if (!user) return null

    const fullName = profile?.full_name ?? null
    const nameParts = fullName?.split(' ') ?? []
    const firstName = nameParts[0] ?? null
    const lastName = nameParts.slice(1).join(' ') || null

    return {
      id: user.id,
      email: user.email ?? '',
      fullName,
      firstName,
      lastName,
      imageUrl: profile?.avatar_url ?? null,
      primaryEmailAddress: { emailAddress: user.email ?? '' },
      emailAddresses: [{ emailAddress: user.email ?? '' }],
    }
  }, [user, profile])

  return {
    isLoaded: !isLoading,
    user: userData,
  }
}

export function useProfile() {
  const {
    isLoading,
    isProfileLoading,
    profile,
    role,
    isApproved,
    refreshProfile,
  } = useAuthContext()

  return {
    isLoading: isLoading || isProfileLoading,
    profile,
    role,
    isApproved,
    refreshProfile,
  }
}
