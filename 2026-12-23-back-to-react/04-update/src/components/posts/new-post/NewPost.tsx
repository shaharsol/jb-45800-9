import { useForm } from 'react-hook-form'
import './NewPost.css'
import type Draft from '../../../models/Draft'
import { createPost } from '../../../services/profile'
import { useContext } from 'react'
import AuthContext from '../../auth/auth/AuthContext'
import { useAppDispatch } from '../../../redux/hooks'
import { createPost as createPostAction } from "../../../redux/profile-slice"

export default function NewPost() {

    const { register, handleSubmit } = useForm<Draft>()
    const { jwt } = useContext(AuthContext)
    const dispatch = useAppDispatch()

    async function submit(draft: Draft) {
        try {
            const post = await createPost(jwt, draft)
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