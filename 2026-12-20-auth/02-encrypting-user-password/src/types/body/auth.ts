export interface Signin {
    username: string
    password: string    
}

export interface Signup extends Signin{
    name: string
}

