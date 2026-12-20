import { useQuery } from "@tanstack/react-query";


export default function useFetch(key: string, queryFn: any) {

    return useQuery({ queryKey: [key], queryFn })
}
