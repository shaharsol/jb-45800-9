import type PostComment from '../../../models/Comment'
import './Comments.css'
import Comment from '../comment/Comment'
import NewComment from '../new-comment/NewComment'

interface CommentsProps {
    postId: string
    comments: PostComment[]
}
export default function Comments(props: CommentsProps) {

    const { comments, postId }  = props

    return (
        <div className='Comments'>
            {comments.map(comment => <Comment key={comment.id} comment={comment}/>)}
            <NewComment postId={postId}/>
        </div>
    )
}