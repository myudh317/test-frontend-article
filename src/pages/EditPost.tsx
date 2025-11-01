import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PostForm from '../shared/PostForm'
import { Post } from '../types'
import { Typography, Alert } from '@mui/material'

export default function EditPost({ posts, updatePost }: { posts: Post[]; updatePost: (p: Post)=>void }){
  const { id } = useParams()
  const nav = useNavigate()
  const post = posts.find(p=>p.id === id)
  
  if(!post) {
    return (
      <Alert severity="error" variant="outlined">
        Post not found
      </Alert>
    )
  }

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Edit Article</h2>
      <PostForm
        initial={post}
        onSubmit={(data)=>{
          updatePost({ ...post, ...data })
          nav('/')
        }}
      />
    </div>
  )
}