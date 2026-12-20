import axios from "axios"

import { toast } from "react-toastify"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"


export default function CreatePost() {
    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')
    const [body, setBody] = useState<string>('')
    const [imgSrc, setImgSrc] = useState<string>('')
    const [image, setImg] = useState<File | null>(null)

    const q = useQueryClient()
    function getBody(e: any) {
        setBody(e.target.value)
    }
    function getImg(e: React.ChangeEvent<HTMLInputElement>) {
        const imgFile = e.target.files?.[0]
        if (!imgFile) return;
        setImg(imgFile)
        setImgSrc(URL.createObjectURL(imgFile))
        e.target.value = ''
    }
    async function createPost(formData: FormData) {
        return await axios.post(`${import.meta.env.VITE_BASE_URL}/posts`, formData, {
            headers: {
                AUTHORIZATION: `Bearer ${token}`
            }
        })
    }
    const { mutate, isPending } = useMutation({
        mutationFn: createPost,
        onSuccess: () => {
            // call feed api
            q.invalidateQueries({ queryKey: ['feed'] })

            toast.success('post created successfully')
            cancel()
        }
    })
    async function handleSubmit() {
        const formdata = new FormData()
        formdata.append('body', body)
        if (image)
            formdata.append('image', image)
        mutate(formdata)
    }

    function CloseImg() {
        setImg(null)
        setImgSrc('')
    }

    function cancel() {
        CloseImg()
        setBody('')
    }


    return (
        <>

            <div className="heading text-center font-bold text-2xl m-5 text-gray-800">New Post</div>

            <div className="editor relative mx-auto rounded-lg flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
                <input value={body} onChange={getBody} className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none" spellCheck="false" placeholder="Title" type="text" />


                <div className="relative">
                    {image &&

                        <>
                            <img src={imgSrc} />
                            <div className="absolute  top-5 left-5" onClick={CloseImg}>

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </div>
                        </>

                    }
                </div>


                <input className="hidden" id="fileEle" type="file" onChange={getImg} />


                <div className="icons flex text-gray-500 m-2">

                    <label htmlFor="fileEle">
                        <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                    </label>

                </div>



                <div className="buttons flex">
                    <div onClick={cancel} className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto">Cancel</div>
                    <div onClick={handleSubmit} className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500">{isPending ? "Posting..." : "Post"}   </div>
                </div>
            </div>
        </>
    )
}
