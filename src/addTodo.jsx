import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addTodo } from "./useTodoList";

export default function AddTodo() {
    const [name, setName] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()

    function hanldeAddTodo() {
        dispatch(addTodo({name: name}))
        navigate("/todolist")
    }

    return(
        <div>
            <h1>Add Todo</h1>
            <input type="text" placeholder="input todo" onChange={(e) => setName(e.target.value)} />
            <button onClick={hanldeAddTodo}>Add</button>
        </div>
    )
}