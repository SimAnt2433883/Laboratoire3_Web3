import { useEffect, useState } from 'react'
import type { Publication } from '../common/Types'

export default function BlogDetails({ id }: { id: string }) {
    const [publication, setPublication] = useState<Publication | null>(null)

    useEffect(() => {
        fetch(`http://localhost:3000/publications/${id}`)
            .then(res => res.json())
            .then(setPublication)
    }, [id])

    if (!publication) return <p>Chargement...</p>

    const contenu = publication.contenu.map((p, i) => <p key={i} className={`fs-5 contenu-${i + 1}`}>{p}</p>)

    return  <>
                <div className="d-flex flex-column">
                    <img className="img-fluid blog-main-img"
                        src="https://www.citypng.com/public/uploads/preview/hd-starbucks-blue-circle-woman-logo-png-70175169477861207dgea2d6k.png" />
                </div>
                <h2 className="lora titre">{publication.titre}</h2>

                {contenu[0]}
                {contenu[1]}

                <div className="d-flex flex-column align-items-center pb-3">
                    <img className="blog-section-img"
                        src="https://www.citypng.com/public/uploads/preview/hd-starbucks-blue-circle-woman-logo-png-70175169477861207dgea2d6k.png" />
                    <span className="fs-4">Caption</span>
                </div>
                
                {contenu[2]}
                {contenu[3]}

            </>
}