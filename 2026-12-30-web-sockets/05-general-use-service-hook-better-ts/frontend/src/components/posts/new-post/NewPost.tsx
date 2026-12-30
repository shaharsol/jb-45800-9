import { useForm } from 'react-hook-form'
import './NewPost.css'
import type Draft from '../../../models/Draft'
import { useAppDispatch } from '../../../redux/hooks'
import { createPost as createPostAction } from "../../../redux/profile-slice"
import useService from '../../../hooks/use-service'
import ProfileService from '../../../services/auth-aware/profile'

export default function NewPost() {

    const { register, handleSubmit } = useForm<Draft>()
    const dispatch = useAppDispatch()

    // const profileService = useService(AuthServices.ProfileService) as ProfileService
    const profileService = useService(ProfileService)

    async function submit(draft: Draft) {
        try {
            const post = await profileService.createPost(draft)
            dispatch(createPostAction(post))
        } catch (e) {
            alert(e)
        }
    }

    return (
        <div className='NewPost'>
            <form onSubmit={handleSubmit(submit)}>
                <input placeholder='title' {...register('title')}/>
                <textarea placeholder='body' {...register('body')}></textarea>
                <button>Create Post</button>
            </form>
        </div>
    )
}