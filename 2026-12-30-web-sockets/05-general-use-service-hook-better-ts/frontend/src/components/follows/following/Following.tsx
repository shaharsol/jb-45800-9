import { useEffect } from "react"
import Follow from "../follow/Follow"
import './Following.css'
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { populate } from "../../../redux/following-slice"
import useService from "../../../hooks/use-service"
import FollowingService from "../../../services/auth-aware/following"

export default function Following () {

    // const [following, setFollowing] = useState<User[]>([])
    const following = useAppSelector(state => state.followingSlice.following)
    const dispatch = useAppDispatch()

    // const followingService = useService(AuthServices.FollowingService) as FollowingService
    const followingService = useService(FollowingService)

    useEffect(() => {
        (async () => {
            try {
                const following = await followingService.getFollowing()
                dispatch(populate(following))
                // setFollowing(following)
            } catch (e) {
                alert(e)
            }
        })()
    }, [])

    return (
        <div className="Following">
            {following.map(follow => <Follow key={follow.id} follow={follow}/>)}
        </div>
    )
}