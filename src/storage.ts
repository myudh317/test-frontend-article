import { Post } from './types'

const KEY = 'blog_posts_v1'

export function loadPosts(): Post[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) return sampleData()
  try { return JSON.parse(raw) as Post[] }
  catch { return sampleData() }
}

export function savePosts(posts: Post[]) { localStorage.setItem(KEY, JSON.stringify(posts)) }

function sampleData(): Post[] {
  const now = Date.now()
  const d = [
    { id: '1', title: 'Hello World', content:'This is the first published post.', category:'General', status:'published', createdAt: now - 1000*60*60*24 },
    { id: '2', title: 'Draft Idea', content:'Some draft content.', category:'Ideas', status:'draft', createdAt: now - 1000*60*60*5 },
    { id: '3', title: 'Old Trash', content:'Removed article', category:'News', status:'trashed', createdAt: now - 1000*60*60*72 }
  ]
  savePosts(d)
  return d
}