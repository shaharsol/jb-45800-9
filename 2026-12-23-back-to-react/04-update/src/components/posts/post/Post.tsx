import { useContext } from 'react'
import type Post from '../../../models/Post'
import { deletePost } from '../../../services/profile'
import Comments from '../comments/Comments'
import './Post.css'
import AuthContext from '../../auth/auth/AuthContext'
import { useAppDispatch } from '../../../redux/hooks'
import { deletePost as deletePostAction } from "../../../redux/profile-slice"
import { useNavigate } from 'react-router-dom'

interface PostProps {
    post: Post
    isReadOnly: boolean
}
export default function Post(props: PostProps) {

    const { 
        id: postId,
        title, 
        body, 
        user: {
            name
        }, 
        createdAt, 
        comments 
    } = props.post

    const { isReadOnly } = props
    const { jwt } = useContext(AuthContext)

    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    async function deleteMe() {
        try {
            if (confirm('you sure u wanna delete?')) {
                await deletePost(jwt, postId)
                dispatch(deletePostAction({ postId }))
            }
        } catch (e) {
            alert(e)
        }
    }

    function updateMe() {
        navigate(`/profile/${postId}`)
    }

    return (
        <div className='Post'>
            <div>{title}</div>
            <div>by {name} published at {createdAt}</div>
            <div>{body}</div>

            <Comments comments={comments}/>

            {!isReadOnly && <div>
                <button onClick={deleteMe}>delete</button>
                <button onClick={updateMe}>update</button>
            </div>}

        </div>
    )
}