import { useState, type PropsWithChildren } from "react";
import AuthContext from "./AuthContext";
import { useAppDispatch } from "../../../redux/hooks";
import { reset as profileReset } from "../../../redux/profile-slice";
import { reset as feedReset } from "../../../redux/feed-slice";
import { reset as followingReset } from "../../../redux/following-slice";
import { reset as followersReset } from "../../../redux/followers-slice";

export default function Auth(props: PropsWithChildren) {
    const [ jwt, setJwt ] = useState<string>(localStorage.getItem('jwt') || '')

    const { children } = props

    const dispatch = useAppDispatch()

    function saveJwt(jwt: string): void {
        setJwt(jwt)
        localStorage.setItem('jwt', jwt)
    }

    function logout(): void {
        saveJwt('')
        dispatch(profileReset())
        dispatch(feedReset())
        dispatch(followingReset())
        dispatch(followersReset())
    }

    return (
        <AuthContext.Provider value={ { jwt, saveJwt, logout } } >
            {children}
        </AuthContext.Provider>
    )
}