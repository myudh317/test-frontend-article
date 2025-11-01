import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Post } from '../types'
import PostForm from '../shared/PostForm'

export default function AddNew({ addPost }: { addPost: (p: Post)=>void }){
  const nav = useNavigate()
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Add New Article</h2>
      <PostForm
        onSubmit={(data)=>{
          addPost({ ...data, id: String(Date.now()), createdAt: Date.now() })
          nav('/')
        }}
      />
    </div>
  )
}