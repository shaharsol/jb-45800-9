import { useForm } from 'react-hook-form'
import './UpdatePost.css'
import type Draft from '../../../models/Draft'
import { getProfile, updatePost } from '../../../services/profile'
import { populate, updatePost as updatePostAction } from "../../../redux/profile-slice"
import { useContext, useEffect } from 'react'
import AuthContext from '../../auth/auth/AuthContext'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { current } from '@reduxjs/toolkit'

export default function UpdatePost() {

    const { postId } = useParams<'postId'>()

    const currentPost = useAppSelector(state => state.profileSlice.profile.find(post => post.id === postId))
    const { register, handleSubmit, reset } = useForm<Draft>()
    const { jwt } = useContext(AuthContext)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    async function submit(draft: Draft) {
        try {
            const post = await updatePost(jwt, postId!, draft)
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
                    const profile = await getProfile(jwt)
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