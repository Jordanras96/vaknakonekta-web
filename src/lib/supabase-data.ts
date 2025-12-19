// Exemples de fonctions pour récupérer les données depuis Supabase
// À utiliser dans vos pages et composants

import { supabase } from '@/lib/supabase'
import type { Product, Category, BlogPost, Testimonial } from '@/lib/types'

// Récupérer tous les produits
export const getProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        name
      )
    `)
    .eq('is_available', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des produits:', error)
    return []
  }

  return data || []
}

// Récupérer un produit par ID
export const getProduct = async (id: string): Promise<Product | null> => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        name
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erreur lors de la récupération du produit:', error)
    return null
  }

  return data
}

// Récupérer les catégories
export const getCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) {
    console.error('Erreur lors de la récupération des catégories:', error)
    return []
  }

  return data || []
}

// Récupérer les articles de blog
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des articles:', error)
    return []
  }

  return data || []
}

// Récupérer un article de blog par ID
export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erreur lors de la récupération de l\'article:', error)
    return null
  }

  return data
}

// Récupérer les témoignages
export const getTestimonials = async (): Promise<Testimonial[]> => {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des témoignages:', error)
    return []
  }

  return data || []
}

// S'abonner à la newsletter
export const subscribeToNewsletter = async (email: string) => {
  const { data, error } = await supabase
    .from('newsletter_subscriptions')
    .insert([{ email }])

  if (error) {
    console.error('Erreur lors de l\'inscription à la newsletter:', error)
    return { success: false, error }
  }

  return { success: true, data }
}

// Exemple d'utilisation dans un composant Next.js
/*
'use client'

import { useState, useEffect } from 'react'
import { getProducts } from '@/lib/supabase-data'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <div>Chargement...</div>

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.price} MGA</p>
        </div>
      ))}
    </div>
  )
}
*/