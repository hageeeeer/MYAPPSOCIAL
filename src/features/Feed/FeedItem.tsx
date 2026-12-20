import { useQuery } from "@tanstack/react-query";
import { timeAgo } from "../../utils/timeago";
import CreateComment from "../Comments/Componenets/CreateComment";
import type { PostInterface } from "../interfaces/feed.interface";
import { getComments } from "../Comments/apis/comment.api";
import Loading from "../../Componenets/Loading";
import CommentItem from "../Comments/Componenets/CommentItem";
import type { CommentInterface } from "../Comments/interfaces/comment-item.api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DecodeFun } from "../../utils/decode-fun";
import DropDownCom from "../Comments/Componenets/DropDown";
import Like from "../../Componenets/Like";



export default function FeedItem({ feed }: { feed: PostInterface }) {

  const navigate = useNavigate()
  const [viewAll, setView] = useState<boolean>(false)
  const [showComment, setShowComment] = useState<boolean>(false)

  function toogleView() {
    setView(!viewAll)
  }
  function toogleComment() {
    setShowComment(!showComment)
  }

  const { data, isLoading } = useQuery({
    queryKey: ['comments', feed._id], queryFn: () => getComments(feed._id),
    select(data) {
      return data?.data?.data?.comments
    }
  })

  if (isLoading)
    return <Loading></Loading>

  const commentsArr: CommentInterface[] = data || []

  function TopComments() {
    return [...commentsArr].sort((a, b) => b.likes.length - a.likes.length) || [...commentsArr].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  function nafigateToProfile() {
    navigate(`/profile/${feed.user._id}`)
  }

  return (

    <div
      className="bg-yt-light-card-bg my-10 dark:bg-yt-dark-card-bg border border-transparent sm:yt-light-border sm:dark:yt-dark-border rounded-none sm:rounded-xl shadow-sm  w-full ">
      <div className="p-3 sm:p-4">
        <div className="flex justify-between items-start mb-3">
          <div onClick={nafigateToProfile} className="flex items-center space-x-3">
            <img className="w-10 h-10 rounded-full object-cover"
              src={feed.user.photo}
              alt="Channel Avatar" />
            <div className="text-sm min-w-0">
              <div className="flex items-center space-x-1">
                <a href="#"
                  className="font-medium text-yt-light-text-primary dark:text-yt-dark-text-primary hover:underline truncate">
                  {feed.user.name}
                </a>
                <svg className="w-3.5 h-3.5 yt-verified-badge 
               " fill="currentColor" viewBox="0 0 16 16"
                  xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd"
                    d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
                    clip-rule="evenodd" />
                </svg>
              </div>
              <p className="text-xs text-yt-light-text-secondary dark:text-yt-dark-text-secondary">
                {timeAgo(feed.createdAt)}
              </p>
            </div>
          </div>

          {feed?.user?._id === DecodeFun() &&
            <DropDownCom id={feed._id} />
          }
        </div>


        <div
          className="text-sm text-yt-light-text-primary dark:text-yt-dark-text-primary mb-3 break-words whitespace-pre-wrap">

          <Link to={`/PostDetails/${feed._id}`}>
            <p>{feed.body}</p>
          </Link>

        </div>


        {feed.image && <div className="mb-3 rounded-lg ">
          <img src={feed.image}
            alt="Post media content" className="w-full object-cover object-center max-h-80" />
        </div>}

        <div className="flex items-center space-x-4 text-yt-light-text-secondary dark:text-yt-dark-text-secondary">
          <Like feed={feed}>

          </Like>
          <button onClick={toogleComment} aria-label="View comments" className="flex items-center space-x-1  rounded-full p-1.5 px-2">
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
            <span className="text-xs font-medium">{feed.commentsCount}</span>
          </button>

          <button aria-label="Share this post" className=" rounded-full p-1.5 ml-auto">
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" /></svg>
          </button>
        </div>

        {/* comments */}


        {!viewAll ?
          TopComments()?.slice(0, 3)?.map(comment => <CommentItem key={comment._id} comment={comment}></CommentItem>) :
          commentsArr?.map(comment => <CommentItem key={comment._id} comment={comment}></CommentItem>)}



        {/* add comment */}

        {showComment && <>

          {/* view comment */}

          {feed.commentsCount > 3 && <p className="text-blue-500 font-bold  text-xs cursor-pointer my-3 px-2" onClick={toogleView}>View All Comments</p>}
          <CreateComment id={feed._id} />

        </>}


      </div>
    </div>


  )
}







