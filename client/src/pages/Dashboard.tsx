import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux"
import { createTask, deleteTask, fetchTasks, updateTask } from "../features/tasks/tasksThunk";

export const Dashboard = () => {

    const dispatch = useDispatch()
    const { tasks, loading } = useSelector((state: any) => state.tasks);
    const { register, handleSubmit, reset } = useForm()

    useEffect(() => {
        dispatch<any>(fetchTasks())
    }, [dispatch])

    const onSubmit = (data: any) => {
        dispatch<any>(createTask(data))
        reset()
    }

    console.log(tasks)

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 mb-6">
                <input {...register("title")} placeholder="Task Title" className="w-full p-2 border rounded" />
                <input {...register("description")} placeholder="Description" className="w-full p-2 border rounded" />
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Task</button>
            </form>

            {loading ? <p>Loading...</p> : (
                <ul className="space-y-3">
                    {Array.isArray(tasks) &&tasks.map((task:any) => (
                        <li key={task._id} className="p-4 border rounded flex justify-between items-center">
                            <div>
                                <h3 className="font-bold">{task.title}task</h3>
                                <p className="text-sm text-gray-600">{task.description}</p>
                                <span className="text-xs text-blue-500">{task.status}</span>
                            </div>
                            <div className="space-x-2">
                                <button onClick={() => dispatch<any>(updateTask({ id: task._id, data: { status: "completed" } }))} className="px-2 py-1 bg-green-500 text-white rounded">
                                    Complete
                                </button>
                                <button onClick={() => dispatch<any>(deleteTask(task._id))} className="px-2 py-1 bg-red-500 text-white rounded">
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
