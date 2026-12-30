import { NavLink } from 'react-router-dom'
import './Header.css'
import { useContext } from 'react'
import AuthContext from '../../auth/auth/AuthContext'
import { jwtDecode } from "jwt-decode"
import type User from '../../../models/User'

export default function Header () {

    const { logout, jwt } = useContext(AuthContext)

    const { name } = jwtDecode(jwt) as User

    function logMeOut() {
        logout()
    }

    return (
        <div className="Header">
            <div>
                Logo
            </div>
            <div>
                <NavLink to="/profile" className="ofer">Porfile</NavLink>
            </div>
            <div>
                <NavLink to="/feed">Feed</NavLink>
            </div>
            <div>
                Welcome {name} | <button onClick={logMeOut}>logout</button>
            </div>
        </div>
    )
}