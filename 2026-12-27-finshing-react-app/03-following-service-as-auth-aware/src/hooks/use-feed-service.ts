import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import FeedService from "../services/auth-aware/feed";


export default function useFeedService(): FeedService {
    const { jwt } = useContext(AuthContext)
    return new FeedService(jwt)
}