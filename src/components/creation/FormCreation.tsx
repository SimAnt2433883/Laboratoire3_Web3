import { useState } from "react"

interface Publication {
    titre: string
    auteur: string
    date: Date
    contenu: string[]
}

export default function FormCreation() {
    const [showDialog, setShowDialog] = useState(false)
    const [titre, setTitre] = useState("")
    const [auteur, setAuteur] = useState("")
    const [contenu, setContenu] = useState(["", "", "", ""])

    const handleContenu = (index: number, value: string) => {
        const updated = [...contenu]
        updated[index] = value
        setContenu(updated)
    }

    const handleConfirm = () => {
        const publication: Publication = {
            titre,
            auteur,
            date: new Date(),
            contenu
        }
        fetch('http://localhost:3000/publications', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(publication),
        })
            .then(() => window.location.href = "index.html")
        setShowDialog(false)
    }

    return (
        <>
            {showDialog && (
                <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmer l'envoi</h5>
                            </div>
                            <div className="modal-body">
                                <p>Voulez-vous enregistrer cette publication?</p>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-primary" onClick={handleConfirm}>Confirmer</button>
                                <button className="btn btn-secondary" onClick={() => setShowDialog(false)}>Annuler</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="d-flex flex-column align-items-center py-3 pb-5">
                <h2 className="lora">Créer une publication de film</h2>
            </div>
            <div className="d-flex flex-column align-items-center">
                <div className="w-100 mb-3">
                    <label htmlFor="titre" className="form-label fs-5">Titre</label>
                    <input
                        type="text" className="form-control fs-5" id="titre"
                        placeholder="Titre du film"
                        value={titre} onChange={e => setTitre(e.target.value)}
                    />
                </div>
                <div className="w-100 mb-3">
                    <label htmlFor="auteur" className="form-label fs-5">Auteur</label>
                    <input
                        type="text" className="form-control fs-5" id="auteur"
                        placeholder="Nom de l'auteur"
                        value={auteur} onChange={e => setAuteur(e.target.value)}
                    />
                </div>
                <div className="w-100 mb-3">
                    <label className="form-label fs-5">Infos</label>
                    {contenu.map((val, i) => (
                        <div key={i} className="d-flex gap-2 align-items-center mb-2">
                            <span className="text-muted">({i + 1})</span>
                            <input
                                name="contenu[]" type="text" className={`form-control fs-5 contenu-${i}`}
                                placeholder={`Ligne ${i + 1}...`}
                                value={val} onChange={e => handleContenu(i, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="d-flex flex-column align-items-center py-2">
                <button
                    className="btn btn-primary align-self-end fs-4 mb-3 px-5"
                    onClick={() => setShowDialog(true)}
                >
                    Enregistrer
                </button>
            </div>
        </>
    )
}