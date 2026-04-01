export interface Publication {
    id?: string
    titre: string
    auteur: string
    date: Date
    contenu: string[]
}

export interface Commentaire {
    publication: string
    date: Date
    contenu: string
}
