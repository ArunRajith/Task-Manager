import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../features/auth/authThunk"

export const Login = () => {

  const {register, handleSubmit} = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading, error} = useSelector((state:any)=>state.auth)

  const onSubmit = (data:any)=>{
    dispatch<any>(loginUser(data)).then((res:any)=>{
      if(!res.error) navigate('/dashboard')
    })
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <input {...register("email")} placeholder="Email" className="w-full p-2 border rounded" />
            <input {...register("password")} type="password" placeholder="Password" className="w-full p-2 border rounded"/>
            {error && <p className="text-red-500">{error}</p>}
            <button>
              {loading ? "Loading...":"Login"}
            </button>
        </form>
    </div>
  )
}
