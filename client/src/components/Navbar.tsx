import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { logoutUser } from "../features/auth/authThunk"

export const Navbar = () => {

    const { user } = useSelector((state: any) => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch<any>(logoutUser())
        navigate('/login')
    }

    return (
        <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between">
            <Link to='/' className="font-bold text-lg">Task Manager</Link>
            <div className="space-x-4">
                {user ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
                    </>
                ) : (
                    <>
                    <Link to='/login'>Login</Link>
                    <Link to='/register'>Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}
