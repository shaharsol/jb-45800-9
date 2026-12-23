import type Post from '../../../models/Post'
import Comments from '../comments/Comments'
import './Post.css'

interface PostProps {
    post: Post
}
export default function Post(props: PostProps) {

    const { 
        title, 
        body, 
        user: {
            name
        }, 
        createdAt, 
        comments 
    } = props.post

    return (
        <div className='Post'>
            <div>{title}</div>
            <div>by {name} published at {createdAt}</div>
            <div>{body}</div>

            <Comments comments={comments}/>

        </div>
    )
}