
import { useState } from 'react'
import './App.css'
import List from './components/List'
import { useAppDispatch, useAppSelector } from './app/hook'
import { addTodo, type TODO } from './core/features/todosSlice'

function App() {
  const [title, setTitle] = useState<string>('')
  const { todos } = useAppSelector((state) => state.todos)
  const dispatch = useAppDispatch()
  const handleAddTodo = () => {
    if (title === '') return;
    const newTodo: TODO = {
      id: new Date().getTime().toString(),
      title: title,
      done: false
    }
    dispatch(addTodo({ TODO: newTodo }))
    console.log(todos);
    setTitle('')
  }

  return (
    <div className='w-full h-screen flex items-center gap-2 py-10 flex-col text-white'>
      <div className='flex w-1/3 gap-4 max-h-12 justify-between'>
        <input value={title} onChange={(e: any) => setTitle(e.target.value)} type="text" placeholder='write a todo' className='outline-none focus:bg-blue-400 rounded-2xl flex-1 text-black bg-blue-200 pl-4' />
        <button onClick={() => handleAddTodo()} className='px-8 py-4 bg-green-600 rounded-2xl grid place-items-center '>ADD</button>
      </div>
      <div className='w-1/2 flex-1 bg-blue-800 flex flex-col'>
        <ul className='grid grid-cols-4'>
          <li className='bg-gray-600'></li>
          <li className='bg-amber-600'></li>
          <li className=''>وضعیت</li>
          <li className='bg-gray-600'>title</li>
        </ul>
        <List items={todos} />
      </div>
    </div>
  )
}

export default App
