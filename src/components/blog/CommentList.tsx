import { useEffect, useState } from 'react'
import type { Commentaire } from '../common/Types'
import Comment from './Comment'

export default function CommentList({ id }: { id: string }) {
    const [commentaires, setCommentaires] = useState<Commentaire[]>([])

    useEffect(() => {
        fetch('http://localhost:3000/commentaires')
            .then(res => res.json())
            .then((data: Commentaire[]) => setCommentaires(data.filter(c => String(c.publication) === String(id))))
    }, [id])

    return <div className="commentaires">
                {commentaires.map((c, i) => <Comment key={i} commentaire={c} />)}
            </div>
}