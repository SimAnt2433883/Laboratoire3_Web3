import { useRef } from 'react'
import type { Commentaire } from '../common/Types'

export default function AddComment({ id }: { id: string }) {
    const textRef = useRef<HTMLTextAreaElement>(null)

    async function handleSubmit() {
        const commentaire: Commentaire = {
            publication: id,
            date: new Date(),
            contenu: textRef.current?.value ?? ''
        }
        await fetch('http://localhost:3000/commentaires', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(commentaire)
        })
        .then(_ => window.location.reload())
        if (textRef.current) textRef.current.value = ''
    }

    return  <div className="d-flex flex-column align-items-center py-2 comment-section">
                <h2 className="align-self-start lora">Commentaires</h2>
                <textarea ref={textRef} className="my-2 align-self-stretch comment-text" rows={4}></textarea>
                <button className="btn btn-primary align-self-end fs-4 mb-3 px-5 comment-submit" onClick={handleSubmit}>Submit</button>
            </div>
}