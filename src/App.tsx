import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { 
  IconButton, 
  AppBar, 
  Toolbar, 
  Typography, 
  CssBaseline, 
  Paper,
  Container,
  Box,
  Button,
  Stack
} from '@mui/material'
import { 
  Brightness4, 
  Brightness7,
  Dashboard,
  Add,
  Visibility
} from '@mui/icons-material'
import AllPosts from './pages/AllPosts'
import AddNew from './pages/AddNew'
import Preview from './pages/Preview'
import EditPost from './pages/EditPost'
import { Post } from './types'
import { loadPosts, savePosts } from './storage'
import Swal from 'sweetalert2'
import { useLocation } from 'react-router-dom'

export default function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })
  const location = useLocation()

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  useEffect(() => setPosts(loadPosts()), [])
  useEffect(() => savePosts(posts), [posts])

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#2563eb',
      },
      background: {
        default: darkMode ? '#121212' : '#f5f5f5',
        paper: darkMode ? '#1e1e1e' : '#ffffff',
      }
    },
  })

  const updatePost = (p: Post) => setPosts(s => s.map(x => x.id === p.id ? p : x))
  const addPost = (p: Post) => setPosts(s => [p, ...s])

  const navItems = [
    { path: '/', label: 'All Posts', icon: <Dashboard /> },
    { path: '/add', label: 'Add New', icon: <Add /> },
    { path: '/preview', label: 'Preview', icon: <Visibility /> }
  ]

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <AppBar 
          position="fixed" 
          elevation={0}
          sx={{
            bgcolor: darkMode ? '#1e1e1e' : '#ffffff',
            borderBottom: 'none'
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              <Typography 
                variant="h6" 
                component="div" 
                sx={{ 
                  flexGrow: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: darkMode ? '#fff' : '#1a1a1a'
                }}
              >
                <Dashboard sx={{ color: darkMode ? '#fff' : '#1a1a1a' }} /> Blog Dashboard
              </Typography>
              
              <Stack direction="row" spacing={1} className="mr-4">
                {navItems.map(({ path, label, icon }) => (
                  <Button
                    key={path}
                    component={Link}
                    to={path}
                    startIcon={icon}
                    variant={location.pathname === path ? "contained" : "text"}
                    color={location.pathname === path ? "primary" : "inherit"}
                    size="large"
                    sx={{
                      color: location.pathname === path 
                        ? '#fff' 
                        : (darkMode ? '#fff' : '#1a1a1a'),
                      '&:hover': {
                        color: location.pathname === path 
                          ? '#fff' 
                          : '#2563eb'
                      }
                    }}
                  >
                    {label}
                  </Button>
                ))}
              </Stack>

              <IconButton 
                onClick={() => setDarkMode(!darkMode)} 
                sx={{ 
                  color: darkMode ? '#fff' : '#1a1a1a',
                  marginLeft: 2,
                  '&:hover': {
                    color: '#2563eb'
                  }
                }}
              >
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 10, mb: 4 }}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3,
              borderRadius: 2,
              backgroundImage: 'none'
            }}
          >
            <Routes>
              <Route path="/" element={<AllPosts posts={posts} setPosts={setPosts} />} />
              <Route path="/add" element={<AddNew addPost={addPost} />} />
              <Route path="/preview" element={<Preview posts={posts} />} />
              <Route path="/edit/:id" element={<EditPost posts={posts} updatePost={updatePost} />} />
            </Routes>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  )
}