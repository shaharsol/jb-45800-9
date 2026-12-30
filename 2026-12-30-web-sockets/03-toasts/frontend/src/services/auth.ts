import type Jwt from "../models/Jwt";
import type Login from "../models/Login";
import axios from 'axios'
import type Signup from "../models/Signup";

export async function signin(login: Login): Promise<Jwt> {
    const { data } = await axios.post<Jwt>(`${import.meta.env.VITE_WEB_SERVER}/auth/login`, login)
    return data
}

export async function signup(signup: Signup): Promise<Jwt> {
    const { data } = await axios.post<Jwt>(`${import.meta.env.VITE_WEB_SERVER}/auth/signup`, signup)
    return data
}