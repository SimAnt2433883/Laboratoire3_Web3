import { createRoot } from "react-dom/client"
import FormCreation from "./components/creation/FormCreation"
import Header from "./components/common/Header"
import Footer from "./components/common/Footer"

createRoot(document.getElementById('header')!).render(<Header />)
createRoot(document.getElementById('root')!).render(<FormCreation />)
createRoot(document.getElementById('footer')!).render(<Footer />)