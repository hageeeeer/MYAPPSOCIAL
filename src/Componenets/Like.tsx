
import type { PostInterface } from '../features/interfaces/feed.interface'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postLike } from '../features/posts/apis/like-post.api'
import { useState } from 'react'

export default function Like({ feed }: { feed: PostInterface }) {
    const [isLike, setLike] = useState(false)
    const q = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: postLike,
        onSuccess: () => {
            q.invalidateQueries({ queryKey: ['feed'] }),
                q.invalidateQueries({ queryKey: ['postDetils', feed._id] })
            setLike(!isLike)
        }
    })


    function postLikeFun() {
        mutate(feed._id)
    }
    return (
        <>

            <div onClick={postLikeFun} className="flex items-center space-x-1">
                <button aria-label="Like this post" className="rounded-full p-1.5">
                    {!isLike ? <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path xmlns="http://www.w3.org/2000/svg" d="M8 10V20M8 10L4 9.99998V20L8 20M8 10L13.1956 3.93847C13.6886 3.3633 14.4642 3.11604 15.1992 3.29977L15.2467 3.31166C16.5885 3.64711 17.1929 5.21057 16.4258 6.36135L14 9.99998H18.5604C19.8225 9.99998 20.7691 11.1546 20.5216 12.3922L19.3216 18.3922C19.1346 19.3271 18.3138 20 17.3604 20L8 20" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#2563eb">
                            <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                        </svg>}

                </button>
                <span className="text-xs font-medium">{feed?.likesCount}</span>
            </div>

        </>
    )
}
