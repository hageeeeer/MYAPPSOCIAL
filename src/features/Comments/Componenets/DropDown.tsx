import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { deletePost } from "../../posts/apis/delete-post.api";
import Loading from "../../../Componenets/Loading";

export const DeleteIcon = ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
);

export const UpdateIcon = ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
);

export const OptionsIcon = ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <circle cx="12" cy="5" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="12" cy="19" r="2" />
    </svg>
);



export default function DropDownCom({id}:{id:string}) {

    const [isOpen, setOpen] = useState(false)

    const q = useQueryClient()
    const {mutate,isPending} = useMutation({mutationFn:deletePost,
        onSuccess:()=>{
           q.invalidateQueries({queryKey:['feed']}),
           q.invalidateQueries({queryKey:['postDetils',id]})
        }
    })

  

    function deletePostFun()
    {
        mutate(id)
    }
    
   
    
    if(isPending)
        return <Loading></Loading>


    return (
        <>

            <div className="bg-gray-100 flex items-center justify-center">
                <div className="relative inline-block text-left">
                    <button onClick={() => setOpen(!isOpen)} id="dropdown-button" className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-gray-700  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500">
                        <OptionsIcon></OptionsIcon>
                    </button>
                    {isOpen && <div id="dropdown-menu" className="origin-top-right absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                        <div className="py-2 p-2" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-button">
                            <a onClick={deletePostFun} className="flex rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer" role="menuitem">
                                <DeleteIcon></DeleteIcon> Delete
                            </a>
                            <a className="flex rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer" role="menuitem">
                                <UpdateIcon></UpdateIcon> Update
                            </a>

                        </div>
                    </div>}
                </div>
            </div>


        </>
    )
}
