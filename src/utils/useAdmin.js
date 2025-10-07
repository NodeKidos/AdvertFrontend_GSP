import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

export default function useAdmin(){
    const [isAdmin,setIsAdmin] = useState(false)
    const {pathname} = useLocation()


    useEffect(()=>{
      if(pathname){
        setIsAdmin(pathname.includes("/admin"))
      } 

    },[pathname])

    return {isAdmin};
}