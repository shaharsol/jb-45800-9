import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import FollowersService from "../services/auth-aware/followers";

export default function useFollowersService(): FollowersService {
    const { jwt } = useContext(AuthContext)
    return new FollowersService(jwt)
}