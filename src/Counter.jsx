import { useDispatch, useSelector } from "react-redux";
import { decrement, getcounter, getdoublecounter, increment } from "./CounterSlice";
export default function Counter() {
    const counter = useSelector(state => state.counter)
    const dispatch = useDispatch()
    const doublecounter = useSelector(getdoublecounter)
    const triplecounter = useSelector(state => getcounter(state, 3))

    function handleIncrement() {
        dispatch(increment())
    }
    function handledecrement() {
        dispatch(decrement())
    }
    return(
        <div>
            <h1>Counter: {counter}</h1>
            <h1>Double counter: {doublecounter}</h1>
            <h1>Triple counter: {triplecounter}</h1>
            <button onClick={handleIncrement}>tambah</button>
            <button onClick={handledecrement}>kurang</button>
            <button onClick={() => dispatch(increment(2))}>tambah 2</button>
            <button onClick={() => dispatch(decrement(2))}>kurang 2</button>
        </div>
    )
}