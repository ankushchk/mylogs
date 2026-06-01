'use server'

import { createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { headers, cookies } from 'next/headers'

export async function forceReauth() {
  const supabase = createServerClient()
  
  await supabase.auth.signOut()
  cookies().delete('google_access_token')
  cookies().delete('google_refresh_token')
  
  redirect('/login')
}

export async function signInWithGoogle() {
  const supabase = createServerClient()
  
  const headersList = headers()
  const host = headersList.get('host') || 'localhost:3000'
  const protocol = headersList.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https')
  const redirectUrl = `${protocol}://${host}/auth/callback`
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: redirectUrl,
      scopes: 'https://www.googleapis.com/auth/fitness.activity.read https://www.googleapis.com/auth/fitness.body.read https://www.googleapis.com/auth/fitness.location.read',
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  })

  if (error) {
    console.error('Error signing in with Google:', error.message)
    return redirect('/login?error=auth_failed')
  }

  if (data.url) {
    redirect(data.url)
  }
}
