import { useForm } from 'react-hook-form'
import './NewComment.css'
import type CommentDraft from '../../../models/CommentDraft'
import { useAppDispatch } from '../../../redux/hooks'
import { newComment } from '../../../redux/profile-slice'
import useService from '../../../hooks/use-service'
import CommentsService from '../../../services/auth-aware/comments'

interface NewCommentProps {
    postId: string
}
export default function NewComment (props: NewCommentProps) {

    const { postId } = props

    const {register, handleSubmit} = useForm<CommentDraft>()

    // const commentsService = useService(AuthServices.CommentsService) as CommentsService
    const commentsService = useService(CommentsService)
    const dispatch = useAppDispatch()

    async function submit(draft: CommentDraft) {
        try {
            const comment = await commentsService.postComment(postId, draft)
            dispatch(newComment(comment))
        } catch (e) {
            alert(e)
        }
    }

    return (
        <div className='NewComment'>
            <form onSubmit={handleSubmit(submit)}>
                <textarea placeholder='add your comment...' {...register('body')}></textarea>
                <button>Add Comment</button>
            </form>
        </div>
    )
}