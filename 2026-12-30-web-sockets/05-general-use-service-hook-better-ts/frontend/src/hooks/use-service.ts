import { useContext } from "react";
import AuthContext from "../components/auth/auth/AuthContext";
import AuthAware from "../services/auth-aware/auth-aware";


export default function useService<T extends AuthAware>(AuthAwareService: {new(jwt: string): T}): T {
    const { jwt } = useContext(AuthContext)

    return new AuthAwareService(jwt)
}
