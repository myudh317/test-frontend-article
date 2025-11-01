export type Status = 'published' | 'draft' | 'trashed'
export interface Post {
  id: string
  title: string
  content: string
  category: string
  status: Status
  createdAt: number
}