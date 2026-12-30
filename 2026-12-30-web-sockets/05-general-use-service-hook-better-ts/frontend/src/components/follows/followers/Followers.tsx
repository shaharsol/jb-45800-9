import { useEffect } from "react"
import Follow from "../follow/Follow"
import './Followers.css'
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { populate } from "../../../redux/followers-slice"
import useService from "../../../hooks/use-service"
import FollowersService from "../../../services/auth-aware/followers"

export default function Followers () {

    // const [followers, setFollowers] = useState<User[]>([])
    const followers = useAppSelector(state => state.followersSlice.followers)
    const dispatch = useAppDispatch()

    // const followersService = useService(AuthServices.FollowersService) as FollowersService
    const followersService = useService(FollowersService)

    useEffect(() => {
        (async () => {
            try {

                if (followers.length === 0) {
                    const followers = await followersService.getFollowers()
                    dispatch(populate(followers))
                }

            } catch (e) {
                alert(e)
            }
        })()
    }, [])

    return (
        <div className="Followers">
            {followers.map(follow => <Follow key={follow.id} follow={follow}/>)}
        </div>
    )
}

