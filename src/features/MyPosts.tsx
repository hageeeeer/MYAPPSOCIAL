import { useQuery } from "@tanstack/react-query"
import { getUserPosts } from "./posts/apis/get-posts.api"
import { DecodeFun } from "../utils/decode-fun"
import FeedItem from "./Feed/FeedItem";
import type { PostInterface } from "./interfaces/feed.interface";


export default function MyPosts() {



    const {data} = useQuery({queryKey:['myposts',DecodeFun()],queryFn:()=>getUserPosts(DecodeFun())})


    
  return (
    <div>
         {data?.data?.posts.map((post: PostInterface) => <FeedItem key={post._id} feed={post}></FeedItem>)}
    </div>
  )
}
