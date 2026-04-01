import { createRoot } from 'react-dom/client'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import BlogList from './components/index/BlogList'
import Filter from './components/index/Filter'

createRoot(document.getElementById('header')!).render(<Header />)
createRoot(document.getElementById('cards')!).render(<BlogList />)
createRoot(document.getElementById('filter')!).render(<Filter />)
createRoot(document.getElementById('footer')!).render(<Footer />)