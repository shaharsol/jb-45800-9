import './Follow.css'
import profilePicSrc from '../../../assets/profile-pic.jpg'
import type User from '../../../models/User'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { follow as followAction, unfollow as unfollowAction } from "../../../redux/following-slice"
import FollowingService from '../../../services/auth-aware/following'
import useService from '../../../hooks/use-service'

interface FollowProps {
    follow: User    
}
export default function Follow(props: FollowProps) {

    const { follow: { name, id } } = props

    const isFollowing = useAppSelector(state => state.followingSlice.following.findIndex(f => f.id === id) > -1)

    const dispatch = useAppDispatch()

    // const followingService = useService(AuthServices.FollowingService) as FollowingService
    const followingService = useService(FollowingService)

    async function followMe() {
        try {
            await followingService.follow(id)
            dispatch(followAction(props.follow))            
        } catch (e) {
            alert(e)
        }
    }

    async function unfollowMe() {
        try {
            await followingService.unfollow(id)
            dispatch(unfollowAction({id: props.follow.id}))            
        } catch (e) {
            alert(e)
        }
    }


    return (
        <div className='Follow'>
            <div>
                <img src={profilePicSrc} />
            </div>
            <div>
                {name}
            </div>
            <div>
                {isFollowing && <button onClick={unfollowMe}>Unfollow</button>}
                {!isFollowing && <button onClick={followMe}>Follow</button>}
            </div>
        </div>
    )
}