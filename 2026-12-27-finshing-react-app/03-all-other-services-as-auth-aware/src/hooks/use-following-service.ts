import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import FollowingService from "../services/auth-aware/following";

export default function useFollowingService(): FollowingService {
    const { jwt } = useContext(AuthContext)
    return new FollowingService(jwt)
}