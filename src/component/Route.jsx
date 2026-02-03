import { createBrowserRouter } from "react-router-dom";
import {CreatePostPage} from "../Pages/CreatePostPage";
import {Home} from '../Pages/Home'
import { LoginPage } from "../Pages/LoginPage";
import { Children } from "react";
import RootLayout from "../Pages/RootLayout";
import PostDetail from "./PostDetail";
import AuthGuard from "../Guard/AuthGuard";
import NotFound from "./NotFound";
import { ExplorePost } from "../Pages/ExplorePost";
import Pagination from "./Pagination";
import ExplorePostPage from "../Pages/ExplorePostPage";
import ModeContext from "../context/ModeContext";
export const router= createBrowserRouter([
    {
        path:"/login",
        element:<LoginPage/>
    },
   
    {
        path:"/",
        element:<AuthGuard/>,//for navbar common view in page
        
    
   children:[
    {
        path:"/",
        element:<Home/>
    },
    {
        path:"/new-post",
        element:<CreatePostPage/>
    },
    {
        path:"/Explore",
        element:<ExplorePostPage/>
    },
    
    //use for post detail page
    {
        path:"/posts/:postId",//dynamic id
        element:<PostDetail/>
    },
   
   
    {
        path: "pages",
        element: <Pagination />,
    },

],
},
    {
        path:"*",
        element:<NotFound/>,
    },  
])