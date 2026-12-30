import type Post from '../../../models/Post'
import Comments from '../comments/Comments'
import './Post.css'
import { useAppDispatch } from '../../../redux/hooks'
import { deletePost as deletePostAction } from "../../../redux/profile-slice"
import { useNavigate } from 'react-router-dom'
import ProfileService from '../../../services/auth-aware/profile'
import useService from '../../../hooks/use-service'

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

    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    // const profileService = useService(AuthServices.ProfileService) as ProfileService
    const profileService = useService(ProfileService)

    async function deleteMe() {
        try {
            if (confirm('you sure u wanna delete?')) {
                await profileService.deletePost(postId)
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
            
            {!isReadOnly && <div>
                <button onClick={deleteMe}>delete</button>
                <button onClick={updateMe}>update</button>
            </div>}
            
            <Comments comments={comments} postId={postId}/>

            

        </div>
    )
}