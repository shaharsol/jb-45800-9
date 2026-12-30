import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import CommentsService from "../services/auth-aware/comments";

export default function useCommentsService(): CommentsService {
    const { jwt } = useContext(AuthContext)
    return new CommentsService(jwt)
}