import { socialNetwork, UserHandle } from "../types"

type handelDataProps = {
    data: UserHandle
}
export default function HandleData({data}: handelDataProps) {
    const links: socialNetwork[] = JSON.parse(data.links).filter((link:socialNetwork) => link.enabled);
    
  return (
    <div className="space-y-6 text-white">
        <p className="text-5xl text-center font-black">{data.handle}</p>
        {data.image && <img src={data.image} className="mx-auto max-w-[250px]"/>}

        <p className="text-lg text-center font-bold">{data.description}</p>

        <div className="mt-20 flex flex-col gap-6">
                {links.length ?
                    links.map(link => (
                        <a 
                        key={link.name}
                        className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        >
                            <img src={`/social/icon_${link.name}.svg`} className="w-12" alt="imagen red social" />
                            <p className="text-black capitalize font-bold text-lg">Visita mi: {link.name}</p>
                            </a>
                    ))
                    : <p className="text-center">No hay enlaces en este perfil</p>}

        </div>
    </div>
  )
}
