import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Post, Status } from '../types'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableRow,
  IconButton,
  Tabs,
  Tab,
  Paper,
  Button,
  Box,
  Typography
} from '@mui/material'
import { Edit, Delete } from '@mui/icons-material'
import Swal from 'sweetalert2'

export default function AllPosts({ posts, setPosts }: { posts: Post[]; setPosts: (p: Post[])=>void }){
  const [tab, setTab] = useState<Status>('published')
  const navigate = useNavigate()

  const filtered = useMemo(()=> posts.filter(p => p.status === tab), [posts, tab])

  const trash = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, trash it!'
    })

    if (result.isConfirmed) {
      setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'trashed' } : p))
      Swal.fire(
        'Trashed!',
        'The post has been moved to trash.',
        'success'
      )
    }
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: Status) => {
    setTab(newValue)
  }

  return (
    <Paper elevation={0} className="p-4">
      <Tabs
        value={tab}
        onChange={handleTabChange}
        textColor="primary"
        indicatorColor="primary"
        className="mb-4"
      >
        <Tab label="Published" value="published" />
        <Tab label="Drafts" value="draft" />
        <Tab label="Trashed" value="trashed" />
      </Tabs>

      {filtered.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            textAlign: 'center'
          }}
        >
          {tab === 'published' && (
            <>
              <Edit
                sx={{
                  fontSize: 64,
                  color: 'text.secondary',
                  mb: 2,
                  opacity: 0.5
                }}
              />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No Published Posts Yet
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Start writing and publish your first post.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                startIcon={<Edit />}
                onClick={() => navigate('/add')}
                sx={{ mt: 2 }}
              >
                Create New Post
              </Button>
            </>
          )}
          {tab === 'draft' && (
            <>
              <Edit
                sx={{
                  fontSize: 64,
                  color: 'text.secondary',
                  mb: 2,
                  opacity: 0.5
                }}
              />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No Draft Posts
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your draft posts will appear here.
              </Typography>
            </>
          )}
          {tab === 'trashed' && (
            <>
              <Delete
                sx={{
                  fontSize: 64,
                  color: 'text.secondary',
                  mb: 2,
                  opacity: 0.5
                }}
              />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Trash is Empty
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Posts moved to trash will appear here.
              </Typography>
            </>
          )}
        </Box>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map(p=> (
              <TableRow 
                key={p.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                hover
              >
                <TableCell>
                  <Link 
                    to={`/edit/${p.id}`}
                    className="text-primary hover:text-primary/80 no-underline"
                  >
                    {p.title}
                  </Link>
                </TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    onClick={() => navigate(`/edit/${p.id}`)}
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  {p.status !== 'trashed' && (
                    <IconButton
                      size="small"
                      onClick={() => trash(p.id)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  )
}