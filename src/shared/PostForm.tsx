import React, { useState } from 'react'
import { Post, Status } from '../types'
import { 
  TextField, 
  Button, 
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper
} from '@mui/material'
import Swal from 'sweetalert2'

type FormData = Omit<Post,'id'|'createdAt'>

const categories = ['General', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Business']

export default function PostForm({ initial, onSubmit }: { initial?: Partial<FormData>, onSubmit: (p: FormData)=>void }){
  const [title, setTitle] = useState(initial?.title||'')
  const [content, setContent] = useState(initial?.content||'')
  const [category, setCategory] = useState(initial?.category||'General')
  const [status, setStatus] = useState<Status>(initial?.status||'draft')

  const handleSubmit = async (newStatus: Status) => {
    if (!title.trim() || !content.trim()) {
      await Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Title and content are required!'
      })
      return
    }

    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to ${newStatus} this post?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: `Yes, ${newStatus} it!`
    })

    if (result.isConfirmed) {
      onSubmit({ title, content, category, status: newStatus })
      Swal.fire(
        'Success!',
        `Post has been ${newStatus}!`,
        'success'
      )
    }
  }

  return (
    <Paper elevation={0} className="p-6">
      <Stack spacing={3}>
        <TextField
          label="Title"
          variant="outlined"
          fullWidth
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        
        <TextField
          label="Content"
          variant="outlined"
          fullWidth
          multiline
          rows={8}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        
        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={e => setCategory(e.target.value)}
          >
            {categories.map(cat => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Stack direction="row" spacing={2} className="mt-4">
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => handleSubmit('published')}
          >
            Publish
          </Button>
          <Button 
            variant="outlined"
            onClick={() => handleSubmit('draft')}
          >
            Save as Draft
          </Button>
        </Stack>
      </Stack>
    </Paper>
  )
}