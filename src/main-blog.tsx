import { createRoot } from 'react-dom/client'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import Blog from './components/blog/Blog'

document.addEventListener('DOMContentLoaded', () => {
    createRoot(document.getElementById('header')!).render(<Header />)
    createRoot(document.getElementById('blog')!).render(<Blog />)
    createRoot(document.getElementById('footer')!).render(<Footer />)
})