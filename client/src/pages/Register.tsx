import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { registerUser } from "../features/auth/authThunk"

export const Register = () => {

  const {register, handleSubmit} = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading, error} = useSelector((state:any)=>state.auth)

  const onSubmit =(data:any)=>{
    dispatch<any>(registerUser(data)).then((res:any)=>{
        if(!res.error) navigate('/login')
    })
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register('name')} placeholder="Name" className="w-full p-2 border rounded"/>
            <input {...register('email')} placeholder="Email" className="w-full p-2 border rounded"/>
            <input {...register("password")} type="password" placeholder="Password" className="w-full p-2 border rounded" />
            {error && <p className="text-red-500">{error}</p>}
            <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">{loading ? 'Loading...':"Register"}</button>
        </form>
    </div>
  )
}
