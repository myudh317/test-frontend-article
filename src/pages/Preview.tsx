import React, { useMemo, useState } from 'react'
import { Post } from '../types'
import { 
  Typography, 
  Card, 
  CardContent,
  CardHeader,
  CardActions,
  Grid,
  Pagination,
  Chip,
  Box,
  Container,
  Avatar,
  IconButton,
  Tooltip,
  Paper
} from '@mui/material'
import { 
  CalendarToday,
  Category as CategoryIcon,
  Share,
  Favorite
} from '@mui/icons-material'

const PAGE_SIZE = 6

export default function Preview({ posts }: { posts: Post[] }){
  const published = useMemo(()=> posts.filter(p=>p.status === 'published').sort((a,b)=> b.createdAt - a.createdAt), [posts])
  const [page, setPage] = useState(1)
  const total = Math.max(1, Math.ceil(published.length / PAGE_SIZE))
  const start = (page-1)*PAGE_SIZE
  const pageItems = published.slice(start, start+PAGE_SIZE)

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <h2 style={{ marginTop: 0, marginBottom: 10 }}>Published Posts</h2>
        {published.length > 0 && (
          <Typography variant="subtitle1" color="text.secondary">
            Showing {pageItems.length} of {published.length} posts
          </Typography>
        )}
      </Box>

      {published.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            px: 4,
            textAlign: 'center',
            bgcolor: 'background.paper',
            borderRadius: '24px',
            border: theme => `1px solid ${theme.palette.divider}`
          }}
        >
          <CategoryIcon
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
          <Typography variant="body2" color="text.secondary">
            When you publish your posts, they will appear here.
          </Typography>
        </Paper>
      ) : (
        <Paper
          elevation={0}
          sx={{
            // p: 4,
            bgcolor: 'background.paper',
          }}
        >
          <Grid container spacing={3}>
            {pageItems.map(p => (
              <Grid key={p.id} component="div" item xs={12} sm={6} md={6}>
                <Card 
                  elevation={0}
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: theme => `1px solid ${theme.palette.divider}`,
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.1)'
                    }
                  }}
                >
                  <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {p.title[0].toUpperCase()}
                      </Avatar>
                    }
                    title={
                      <Typography variant="h6" component="h3">
                        {p.title}
                      </Typography>
                    }
                    subheader={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                        <CalendarToday fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          {new Date(p.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </Typography>
                      </Box>
                    }
                  />
                  
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ mb: 2 }}>
                      <Chip
                        icon={<CategoryIcon />}
                        label={p.category}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        mb: 1
                      }}
                    >
                      {p.content}
                    </Typography>
                  </CardContent>

                  <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                    <Box>
                      <Tooltip title="Like">
                        <IconButton size="small">
                          <Favorite fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Share">
                        <IconButton size="small">
                          <Share fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={total}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton 
              showLastButton
              sx={{
                '& .MuiPaginationItem-root': {
                  fontSize: '1rem'
                }
              }}
            />
          </Box>
        </Paper>
      )}
    </Container>
  )
}