import AddComment from './AddComment'
import BlogDetails from './BlogDetails'
import CommentList from './CommentList'

export default function Blog() {
    const params = new URLSearchParams(window.location.search)
    const id = params.get('id') as string

    return (
        <>
            <BlogDetails id={id} />
            <AddComment id={id} />
            <CommentList id={id} />
        </>
    )
}