import { useRef, useState } from "react";
import { useAppDispatch } from "../../app/hook";
import { Delete, edit, toggle, type TODO } from "../../core/features/todosSlice";

export default function List(items: any) {
    const [isEditing, setIsEditing] = useState<string>('')
    const [newTitle, setNewTitle] = useState<string>('')
    const inputRef = useRef<HTMLInputElement>(null)
    const dispatch = useAppDispatch()
    const handleEdite = (id: string, title: string) => {
        if (!isEditing || isEditing !== id) {
            setNewTitle(title)
            setIsEditing(id)
        } else {
            dispatch(edit({ update: { title: newTitle }, id: id }))
            setIsEditing('')
        }
    }

    return (
        <div>
            {
                items.items?.map((todo: TODO) => {
                    return (
                        (
                            <div key={todo.id} className='grid grid-cols-4 my-2 text-white'>
                                <div>
                                    <button onClick={() => { handleEdite(todo.id, todo.title) }} className="bg-red-600 px-2 py-1 cursor-pointer rounded-2xl">{isEditing === todo.id ? "save" : "edit"}</button>
                                </div>
                                <div>
                                    <button onClick={() => { dispatch(Delete({ id: todo.id })) }} className="bg-red-600 px-2 py-1 cursor-pointer rounded-2xl">delete
                                    </button>
                                </div>
                                <div className="flex justify-center">
                                    <div className={`w-12 h-6 rounded-full items-center flex px-1 bg-amber-600`}>
                                        <button type="button" onClick={() => {
                                            dispatch(toggle({ id: todo.id }))
                                            setIsEditing('')
                                            setNewTitle('')
                                        }} className={`${todo.done ? "translate-x-5 bg-blue-500" : "translate-x-0 bg-gray-600"} w-5 h-5 cursor-pointer transition-all  rounded-full`}></button>
                                    </div>
                                </div>
                                <div>
                                    <input ref={inputRef} id={todo.id} className="w-full" type="text" value={isEditing === todo.id ? newTitle : todo.title} onChange={(e) => setNewTitle(e.target.value)} disabled={isEditing !== todo.id} />
                                </div>
                            </div>
                        )
                    )
                })
            }
        </div>
    )
}