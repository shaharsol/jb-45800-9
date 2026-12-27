import type PostComment from '../../../models/Comment'
import './Comments.css'
import Comment from '../comment/Comment'

interface CommentsProps {
    comments: PostComment[]
}
export default function Comments(props: CommentsProps) {

    const { comments }  = props

    return (
        <div className='Comments'>
            {/* <NewComment /> */}
            {comments.map(comment => <Comment key={comment.id} comment={comment}/>)}
        </div>
    )
}