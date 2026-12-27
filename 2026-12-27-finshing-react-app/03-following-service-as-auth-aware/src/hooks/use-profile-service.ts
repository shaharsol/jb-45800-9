import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import ProfileService from "../services/auth-aware/profile";


export default function useProfileService(): ProfileService {
    const { jwt } = useContext(AuthContext)
    return new ProfileService(jwt)
}