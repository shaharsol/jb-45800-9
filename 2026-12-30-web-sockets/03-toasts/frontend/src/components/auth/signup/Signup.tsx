import './Signup.css'
import { useContext } from "react";
import { signup } from '../../../services/auth'
import { useForm } from 'react-hook-form'
import AuthContext from "../auth/AuthContext";
import type Signup from "../../../models/Signup";

export default function Signup() {

    const { register, handleSubmit } = useForm<Signup>()

    const { saveJwt } = useContext(AuthContext)

    async function submit(signupData: Signup) {
        // console.log(login)
        try {
            const { jwt } = await signup(signupData)
            saveJwt(jwt)
        } catch (err) {
            alert(err)
        }
    }

    return (
        <div className="Signup">
            <h2>Signup</h2>
            <form onSubmit={handleSubmit(submit)}>
                <input placeholder="username" {...register('username')} />
                <input placeholder="password" {...register('password')} />
                <input placeholder="name" {...register('name')} />
                <button>signup</button>
            </form>
        </div>
    )
}
