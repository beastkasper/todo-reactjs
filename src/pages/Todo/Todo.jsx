import { useState } from "react";
import styles from "./Todo.module.css"

const Todo = () => {

    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");


    const handleAdd = () => {
        if (input.trim() !== "") {
            setTasks([...tasks, input]);
            setInput("");
        }
    }

    const handleDelete = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index)
        setTasks(newTasks)
    }

    console.log(tasks);


    return (
        <div className={styles.wrapper}>
            <div className={styles.leftSide}>
                <h1>Задачи</h1>
                <input value={input} onChange={event => setInput(event.target.value)} className={styles.input} type="text" />
                <button onClick={handleAdd} >Добавить</button>
            </div>
            <ul>
                {tasks.map((task, index) => (
                    <li>{task} <button onClick={() => handleDelete(index)} >D</button> </li>
                ))}
            </ul>
        </div>
    )
}

export default Todo