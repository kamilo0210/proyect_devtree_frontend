import DevTreeInput from "../components/DevTreeInput";
import { social } from "../data/social"
import { useEffect, useState } from "react"
import { isValidUrl } from "../utils";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "../api/DevTreeApi";
import { socialNetwork, User } from "../types";

export default function LinkTreeView() {

  const queryClient = useQueryClient();
  const user:User = queryClient.getQueryData(['user'])!
  const links:socialNetwork[] = JSON.parse(user.links)
  const [devTreeLinks, setDevTreeLinks] = useState(social);

  const { mutate } = useMutation({
    mutationFn:updateProfile,
    onError: (error) =>{
      toast.error(error.message)
    },
    onSuccess: () => {
      toast.success('Actualizado Correctamente')
    }
  })

  useEffect(() => {
    const updatedData = devTreeLinks.map(item => {
      const userLink = JSON.parse(user.links).find((link: socialNetwork) => link.name === item.name  )
      if(userLink){
        return {...item, url:userLink.url, enabled:userLink.enabled}
      }
      return item
    })

    setDevTreeLinks(updatedData)
  }, [])

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement> ) =>{
    const uptadedLink = devTreeLinks.map( 
      link => link.name === e.target.name ? {...link, url: e.target.value } : link
    )
    setDevTreeLinks(uptadedLink)
  }

  

  const handleEneableLink = (socialNetwork: string) => {
    const updatedlinks = devTreeLinks.map(link => {
      if(link.name === socialNetwork ){
        if(isValidUrl(link.url)){
          return  {...link, enabled: !link.enabled} 
        }else{
          toast.error('Url no valida')
        }
      }
      return link
    })
    setDevTreeLinks(updatedlinks)

    let updatedItems:socialNetwork[] = []
    const selectedSocialNetwork = updatedlinks.find(link => link.name === socialNetwork)
    if (selectedSocialNetwork?.enabled){
      const id = links.filter(link => link.id).length + 1
      if(links.some(link => link.name === socialNetwork)){

        updatedItems = links.map(link => {
          if(link.name === socialNetwork){
            return {
              ...link, 
              enabled:true,
              id
            }
          }else{
            return link
          }
        })

      }else{
        const newItem = {
          ...selectedSocialNetwork,
          id
        }
        updatedItems= [...links, newItem]
      }
    }else{
      const indexToUpdate = links.findIndex(link => link.name === socialNetwork)
      updatedItems = links.map(link => {
        if(link.name === socialNetwork){
          return {
            ...link,
            id: 0,
            enabled: false
          }
        }else if(link.id > indexToUpdate && (indexToUpdate !== 0 && link.id === 1)){
          return {
            ...link, 
            id: link.id - 1
          }
        }
        else return link
      })
    }

       //Almacena en la base de datos
    queryClient.setQueryData(['user'], (prevData:User) => {
      return {
        ...prevData,
        links:JSON.stringify(updatedItems)
      }
    })

  }

  return (
    <>
    <div className="space-y-5 ">
    {devTreeLinks.map(item => (
      <DevTreeInput
      item={item}
      key={item.name}
      handleUrlChange={handleUrlChange}
      handleEneableLink={handleEneableLink}
      />
    ))}

    <button
      className="
      bg-cyan-400 
      p-2 
      text-lg 
      w-full 
      uppercase 
      text-slate-600 rounded-lg font-bold"
      onClick={() => mutate(queryClient.getQueryData(['user'])!)}
        >Guardar Cambios</button>
    </div>
    
    
    </>
  )
}
