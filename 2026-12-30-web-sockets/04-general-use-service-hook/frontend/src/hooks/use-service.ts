import { useContext } from "react";
import type AuthAware from "../services/auth-aware/auth-aware";
import AuthContext from "../components/auth/auth/AuthContext";
import CommentsService from "../services/auth-aware/comments";
import FeedService from "../services/auth-aware/feed";
import FollowersService from "../services/auth-aware/followers";
import FollowingService from "../services/auth-aware/following";
import ProfileService from "../services/auth-aware/profile";

export enum AuthServices {
    ProfileService = 'ProfileService',
    FeedService = 'FeedService',
    FollowingService = 'FollowingService',
    FollowersService = 'FollowersService',
    CommentsService = 'CommentsService'
}

export default function useService(serviceType: AuthServices): AuthAware {
    const { jwt } = useContext(AuthContext)

    switch (serviceType) {
        case AuthServices.CommentsService:
            return new CommentsService(jwt)
        case AuthServices.FeedService:
            return new FeedService(jwt)
        case AuthServices.FollowersService:
            return new FollowersService(jwt)
        case AuthServices.FollowingService:
            return new FollowingService(jwt)
        case AuthServices.ProfileService:
            return new ProfileService(jwt)
    }

}

// the cons of this solution is that for every service
// we add we must use the enum
// plus, we must bend typescript using the `as` keyword when we use 
// useService in the components