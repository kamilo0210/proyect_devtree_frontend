import { Link } from "react-router-dom"

export default function HomeNavigation() {
  return (
    <>
        <Link
        to='/auth/login'
            className="text-white p-2 uppercase font-black text-xs cursor-pointer"
        >Iniciar Sesion</Link>
        <Link
        to='/auth/register'
            className="rounded-lg bg-lime-500 p-2  font-bold text-slate-800 cursor-pointer"
        >Registrarme</Link>
    
    </>
  )
}
