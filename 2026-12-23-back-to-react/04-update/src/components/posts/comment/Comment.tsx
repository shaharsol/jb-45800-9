import type PostComment from '../../../models/Comment'
import './Comment.css'

interface CommentProps {
    comment: PostComment
}
export default function Comment(props: CommentProps) {
    const { body, createdAt, user: { name } } = props.comment

    return (
        <div className='Comment'>
            <div>{body}</div>
            <div>by {name} at {createdAt}</div>
        </div>
    )

}