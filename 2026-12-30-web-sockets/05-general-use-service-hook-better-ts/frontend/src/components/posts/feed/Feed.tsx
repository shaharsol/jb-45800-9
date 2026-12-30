import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { populate } from "../../../redux/feed-slice"
import Post from "../post/Post"
import useTitle from "../../../hooks/use-title"
import { extractErrorMessage } from "../../../common/util"
import { toast, ToastContainer } from 'react-toastify';
import useService from "../../../hooks/use-service"
import FeedService from "../../../services/auth-aware/feed"

export default function Feed() {
    useTitle('Froyke - Feed')

    const feed = useAppSelector(state => state.feedSlice.feed)
    const dispatch = useAppDispatch()

    // const feedService = useFeedService()
    // const feedService = useService(AuthServices.FeedService) as FeedService
    const feedService = useService(FeedService)
    

    useEffect(() => {
        (async() => {
            try {
                if (feed.length === 0) {
                    const postsInFeed = await feedService.getFeed()
                    dispatch(populate(postsInFeed))
                }                
            } catch (error) {
                
                toast(extractErrorMessage(error))
            }
        })()
    }, [])

    return (
        <div className="Feed">
            {feed.map(post => <Post key={post.id} post={post} isReadOnly={true}/>)}
            <ToastContainer />
        </div>
    )
}