import { useState, useEffect } from 'react'
import type { Publication } from '../common/Types'
import BlogCard from './BlogCard'

export default function BlogList() {
  const [publications, setPublications] = useState<Publication[]>([])

  useEffect(() => {
    fetch('http://localhost:3000/publications')
      .then(res => res.json())
      .then(data => setPublications(data))
}, [])

  return (
    <div className="row g-5 justify-content-start mb-5">
      {publications.map(p => <BlogCard key={p.id} publication={p} />)}
    </div>
  )
}