import { useContext, useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { getProfile } from "../../../services/profile"
import { populate } from "../../../redux/profile-slice"
import Post from "../post/Post"
import AuthContext from "../../auth/auth/AuthContext"
import NewPost from "../new-post/NewPost"
import useTitle from "../../../hooks/use-title"

export default function Profile() {


    useTitle('Froyke - Profile')

    const profile = useAppSelector(state => state.profileSlice.profile)
    const dispatch = useAppDispatch()
    const { jwt } = useContext(AuthContext)

    useEffect(() => {
        (async() => {
            try {
                if (profile.length === 0) {
                    const postsInProfile = await getProfile(jwt)
                    dispatch(populate(postsInProfile))
                }                
            } catch (e) {
                alert(e)
            }
        })()
    }, [])

    return (
        <div className="Profile">
            <NewPost />
            {profile.map(post => <Post key={post.id} post={post} isReadOnly={false}/>)}
        </div>
    )
}