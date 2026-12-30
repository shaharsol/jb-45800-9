import { useForm } from 'react-hook-form'
import './UpdatePost.css'
import type Draft from '../../../models/Draft'
import { populate, updatePost as updatePostAction } from "../../../redux/profile-slice"
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import ProfileService from '../../../services/auth-aware/profile'
import useService from '../../../hooks/use-service'

export default function UpdatePost() {

    const { postId } = useParams<'postId'>()

    const currentPost = useAppSelector(state => state.profileSlice.profile.find(post => post.id === postId))
    const { register, handleSubmit, reset } = useForm<Draft>()
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    // const profileService = useService(AuthServices.ProfileService) as ProfileService
    const profileService = useService(ProfileService)

    async function submit(draft: Draft) {
        try {
            const post = await profileService.updatePost(postId!, draft)
            dispatch(updatePostAction(post))
            navigate('/profile')
        } catch (e) {
            alert(e)
        }
    }

    useEffect(() => {
        (async() => {
            try {
                if (!currentPost) {
                    const profile = await profileService.getProfile()
                    dispatch(populate(profile))
                } else {
                    const { title, body } = currentPost
                    reset({ title, body })
                }
            } catch (e) {
                alert(e)
            }
        })()
    }, [ currentPost ])

    return (
        <div className='UpdatePost'>
            <form onSubmit={handleSubmit(submit)}>
                <input {...register('title')}/>
                <textarea {...register('body')}></textarea>
                <button>Save Changes</button>
            </form>
        </div>
    )
}