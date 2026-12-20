import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState, type ChangeEvent } from "react"
import { addComment } from "../apis/add-comment.api";


export default function CreateComment({ id }: { id: string }) {

  console.log("id", id);


  const content = useRef<HTMLTextAreaElement | null>(null);
  const [image, setImage] = useState<File | null>(null)
  const [imgPreview, setImgPreview] = useState<string>('')

  const query = useQueryClient()
  //  mutation

  const { mutate, isPending } = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ['feed'] })
      query.invalidateQueries({ queryKey: ['comments', id] })
      Cancel()
    }
  })




  //////////////// getImage
  function getImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return;
    setImage(file)
    setImgPreview(URL.createObjectURL(file))
  }


  //////get Data
  function getData(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log(content.current?.value);
    console.log(image);
    const formData = new FormData()
    formData.append('content', content.current?.value!)
    if (image)
      formData.append('image', image)


    mutate({ id, formData })
  }

  function CloseImg() {
    setImage(null)
    setImgPreview('')
  }

  function Cancel() {
    CloseImg()
    if (content.current)
      content.current!.value = ''
  }


  return (

    <div className="flex mx-auto items-center justify-center shadow-lg   mb-4 ">
      <form onSubmit={getData} className="w-full max-w-xl bg-white rounded-lg px-4 py-2">
        <div className="flex flex-wrap -mx-3 ">
          <p className="px-4 pt-3 pb-1 text-gray-800 text-xs font-bold">Add a new comment</p>
          <div className="w-full md:w-full px-4 mb-2 mt-2">
            <textarea ref={content} className="bg-gray-100 rounded border border-gray-400 leading-normal resize-none w-full h-15 py-1 px-3 font-medium placeHolder-gray-700 focus:outline-none focus:bg-white" name="body" placeholder='Type Your Comment' required></textarea>
          </div>

          <div className="relative">
            {imgPreview &&

              <div className="px-4">
                <img src={imgPreview} />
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
              </div>

            }
          </div>
        </div>


        <input className="hidden" id={`file-${id}`} type="file" onChange={getImage} />



        <div className="w-full flex justify-end items-center md:w-full gap-4 my-2">
          <div className="">
            <input type='submit' className="bg-white text-gray-700 font-medium py-1 px-4 border border-gray-400 rounded-lg tracking-wide mr-1 hover:bg-gray-100" value={isPending ? 'Post Comment ...' : 'Post Comment'} />
          </div>
          <label htmlFor={`file-${id}`}>
            <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
          </label>

        </div>
      </form>
    </div>

  )
}
