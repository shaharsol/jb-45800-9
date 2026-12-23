import { useContext, useEffect, useState } from "react"
import Follow from "../follow/Follow"
import type User from "../../../models/User"
import { getFollowers } from "../../../services/followers"
import AuthContext from "../../auth/auth/AuthContext"
import './Followers.css'
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { populate } from "../../../redux/followers-slice"

export default function Followers () {

    // const [followers, setFollowers] = useState<User[]>([])
    const followers = useAppSelector(state => state.followersSlice.followers)
    const dispatch = useAppDispatch()

    const { jwt } = useContext(AuthContext)

    useEffect(() => {
        (async () => {
            try {

                if (followers.length === 0) {
                    const followers = await getFollowers(jwt)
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