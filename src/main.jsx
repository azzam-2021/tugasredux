import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './CounterSlice.js'
import Counter from './Counter.jsx'
import ListTodo from './ListTodo.jsx'
import UpdateTodo from './UpdateTodo.jsx'
import AddTodo from './addTodo.jsx'
import { todoListSlice } from './useTodoList.js'
import TodoApp from './TodoApp.jsx'
import { todoSlice } from './todoSlice.js'

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    todoList: todoListSlice.reducer,
    todo: todoSlice.reducer
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path={"/todotugas"} element={<TodoApp/>} />
          <Route path={"/todolist"} element={<ListTodo/>}/>
          <Route path={"/todolist/add"} element={<AddTodo/>}/>
          <Route path={"/todolist/:id/edit"} element={<UpdateTodo/>}/>
          <Route path={"/"} element={<App/>} />
          <Route path={"/counter"} element={
            <>
            <Counter/>
            <Counter/>
            </>
          } />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
