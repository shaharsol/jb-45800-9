import type { AxiosInstance } from "axios";
import axios from "axios";

export default abstract class AuthAware {

    protected axiosInstance: AxiosInstance // public | protected | private
    // public - anyone with an access to an object of this class, can access this member
    // protected - any object of this class, or of any decendant of this class, can access this member
    // private - only this class has access, no decendant classes can access
    constructor(public jwt: string) {
        this.axiosInstance = axios.create({
            baseURL: import.meta.env.VITE_WEB_SERVER,
            headers: {
                'Authorization': `Bearer ${this.jwt}`
            }
        })
    }
}