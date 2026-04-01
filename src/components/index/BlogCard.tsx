import type {Publication} from "../common/Types"

export default function BlogCard({ publication }: { publication: Publication }) {
    return (
      <div className="col-12 col-md-4">
        <a href={`blogPost.html?id=${publication.id}`}>
          <div className="card border-dark border-3 rounded">
            <img src="https://www.citypng.com/public/uploads/preview/hd-starbucks-blue-circle-woman-logo-png-70175169477861207dgea2d6k.png" className="card-img-top" alt={publication.titre} />
            <div className="card-body">
              <h3 className="card-title bg-dark text-white p-3 lora">{publication.titre}</h3>
              <p className="card-text fs-5">{publication.contenu[0]}</p>
            </div>
          </div>
        </a>
      </div>
    )
  }