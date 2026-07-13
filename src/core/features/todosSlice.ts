import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store.ts'
import { defaultTodos } from '../constants/index.tsx';

export interface TODO {
    id: string;
    title: string;
    done: boolean;
}
export interface todosState {
    todos: Array<TODO> | null | undefined
}
const SetTODOsDefault = (): Array<TODO> | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem('todos');
    return data ? JSON.parse(data) : null;

};
const initialState: todosState = {
    todos: SetTODOsDefault() || defaultTodos,
}

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        setTodos: () => {

        },
        addTodo: (state, action: PayloadAction<{ TODO: TODO }>) => {
            const { TODO } = action.payload;
            state.todos?.push(TODO)
            localStorage.setItem("todos", JSON.stringify(state.todos))
        },
        Delete: (state, action: PayloadAction<{ id: string }>) => {
            const { id } = action.payload;
            state.todos = state.todos?.filter(todo => todo.id !== id)
            localStorage.setItem("todos", JSON.stringify(state.todos))
        },
        // Use the PayloadAction type to declare the contents of `action.payload`
        edit: (state, action: PayloadAction<{ update: Partial<TODO>, id: string }>) => {
            const { update, id } = action.payload;
            const todo = state.todos?.find(item => item.id === id)
            if (todo) {
                Object.assign(todo, update)
                localStorage.setItem("todos", JSON.stringify(state.todos))
            }
        },
        toggle: (state, action: PayloadAction<{ id: string }>) => {
            const { id } = action.payload;
            state.todos = state.todos?.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo)
            localStorage.setItem("todos", JSON.stringify(state.todos))
        }
    },
})

export const { addTodo, Delete, edit, toggle } = todoSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.todos

export default todoSlice.reducer