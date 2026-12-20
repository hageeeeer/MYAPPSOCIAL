import type { CommentInterface } from '../interfaces/comment-item.api'

export default function CommentItem({ comment }: { comment: CommentInterface }) {
  
  return (
    <div>
      <div className="flex justify-between items-start my-3">
        <div className="flex items-center space-x-3">
          <img className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            src={comment?.commentCreator?.photo}
            alt="Channel Avatar" />
          <div className="text-sm min-w-0">
            <div className="flex items-center space-x-1">
              <a href="#"
                className="font-medium text-yt-light-text-primary dark:text-yt-dark-text-primary hover:underline truncate">
                {comment?.commentCreator?.name}
              </a>
              <svg className="w-3.5 h-3.5 yt-verified-badge flex-shrink-0" fill="currentColor" viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd"
                  d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
                  clip-rule="evenodd" />
              </svg>
            </div>
            <p className="text-xs text-yt-light-text-secondary dark:text-yt-dark-text-secondary">
              {comment?.content}
            </p>
          </div>
        </div>
        <button aria-label="More options" className="text-yt-light-text-secondary dark:text-yt-dark-text-secondary hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path></svg>
        </button>
      </div>


      {comment.image && <div className="mb-3 rounded-lg overflow-hidden">
        <img src={comment?.image}
          alt="Post media content" className="w-full object-cover object-center max-h-80" />
      </div>}
    </div>
  )
}
