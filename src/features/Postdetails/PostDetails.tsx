import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getPostDetails } from './apis/get-post-details'
import Loading from '../../Componenets/Loading'
import FeedItem from '../Feed/FeedItem'

export default function PostDetails() {

    const {id} = useParams()

    const {data,isLoading} = useQuery({queryKey:['postDetils',id],queryFn:()=>getPostDetails(id!)})
  
    if(isLoading)
      return <Loading></Loading>

  return (
    <div>
      <FeedItem feed={data?.data?.post}></FeedItem>
    </div>
  )
}
