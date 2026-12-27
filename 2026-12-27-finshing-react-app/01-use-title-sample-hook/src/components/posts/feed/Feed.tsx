import { useContext, useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { getFeed } from "../../../services/feed"
import AuthContext from "../../auth/auth/AuthContext"
import { populate } from "../../../redux/feed-slice"
import Post from "../post/Post"
import useTitle from "../../../hooks/use-title"

export default function Feed() {
    useTitle('Froyke - Feed')

    const feed = useAppSelector(state => state.feedSlice.feed)
    const dispatch = useAppDispatch()
    const { jwt } = useContext(AuthContext)

    useEffect(() => {
        (async() => {
            try {
                if (feed.length === 0) {
                    const postsInFeed = await getFeed(jwt)
                    dispatch(populate(postsInFeed))
                }                
            } catch (e) {
                alert(e)
            }
        })()
    }, [])

    return (
        <div className="Feed">
            {feed.map(post => <Post key={post.id} post={post} isReadOnly={true}/>)}
        </div>
    )
}