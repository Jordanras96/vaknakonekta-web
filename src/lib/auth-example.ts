// Exemple d'utilisation de l'authentification Supabase
// À ajouter dans vos composants quand vous voudrez implémenter l'authentification

import { supabase } from '@/lib/supabase'

// Inscription
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { data, error }
}

// Connexion
export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

// Déconnexion
export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

// Récupérer l'utilisateur actuel
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Exemple d'utilisation dans un composant React
/*
import { useState, useEffect } from 'react'
import { signIn, signOut, getCurrentUser } from '@/lib/auth'

export default function AuthExample() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    getCurrentUser().then(setUser)
  }, [])

  const handleSignIn = async () => {
    const { data, error } = await signIn(email, password)
    if (error) console.error(error)
    else setUser(data.user)
  }

  const handleSignOut = async () => {
    await signOut()
    setUser(null)
  }

  if (user) {
    return (
      <div>
        <p>Connecté en tant que: {user.email}</p>
        <button onClick={handleSignOut}>Déconnexion</button>
      </div>
    )
  }

  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
      />
      <button onClick={handleSignIn}>Connexion</button>
    </div>
  )
}
*/