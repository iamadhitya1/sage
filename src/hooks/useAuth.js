import { useUser, useClerk } from '@clerk/clerk-react'

export function useAuth() {
  const { user, isLoaded } = useUser()
  const { signOut: clerkSignOut } = useClerk()

  const authUser = user
    ? {
        id: user.id,
        email: user.primaryEmailAddress?.emailAddress ?? '',
      }
    : null

  const signOut = () => clerkSignOut()

  return { user: authUser, loading: !isLoaded, signOut }
}
