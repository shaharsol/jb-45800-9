import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { populate } from "../../../redux/profile-slice"
import Post from "../post/Post"
import NewPost from "../new-post/NewPost"
import useTitle from "../../../hooks/use-title"
import useService, { AuthServices } from "../../../hooks/use-service"
import ProfileService from "../../../services/auth-aware/profile"

export default function Profile() {


    useTitle('Froyke - Profile')

    const profile = useAppSelector(state => state.profileSlice.profile)
    const dispatch = useAppDispatch()

    // const profileService = useProfileService()
    const profileService = useService(AuthServices.ProfileService) as ProfileService

    useEffect(() => {
        (async() => {
            try {
                if (profile.length === 0) {
                    const postsInProfile = await profileService.getProfile()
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