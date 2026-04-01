import type { Commentaire } from '../common/Types'

export default function Comment({ commentaire }: { commentaire: Commentaire }) {
    return (
        <div className="container-fluid my-4">
            <div className="row align-items-start">
                <div className="col-3 col-md-2 col-lg-1">
                    <img src="https://i.pinimg.com/1200x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                        className="img-fluid"
                        style={{ borderRadius: "50%" }} />
                </div>
                <div className="col-9 col-md-10 col-lg-11">
                    <p className="fs-6 mb-0">{commentaire.contenu}</p>
                </div>
            </div>
        </div>
    )
}