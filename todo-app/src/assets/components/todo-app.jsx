import { useState } from 'react'

export function InputForm() {
    const [todos, setTodos] = useState([]);
    const [userInput, setUserInput] = useState('')
    const [editIndex, setEditIndex] = useState(null);

    function getUserInput(e) {
        setUserInput(e.target.value)
    }

    function addTodo() {
        if (!userInput) {
            return alert("Todo is required");
        }
        let copyList = [...todos]
        if (editIndex !== null) {
            copyList[editIndex] = userInput;
            setEditIndex(null);
        } else {
            copyList.push(userInput);
        }

        setTodos(copyList);
        setUserInput('');
    }

    function deleteTodo(indexValue) {
        const copyTodoList = [...todos]
        copyTodoList.splice(indexValue, 1);
        setTodos(copyTodoList);
    }

    function editTodo(index) {
        setUserInput(todos[index]);
        setEditIndex(index);
    }

    return (
        <div className="todo-container">
            <h1 className="title">To-Do App List</h1> <br />
            <div className="todo-input">
                <input type="text" placeholder="add todo" onChange={getUserInput} value={userInput} />
                <button onClick={addTodo}>
                    {editIndex !== null ? "Update" : "Add"}
                </button>
            </div>


            <ul>
                {todos.map((element, index) => {
                    return <li key={index}>
                        {element} <button onClick={() => deleteTodo(index)}><i className="fa-solid fa-trash-can"></i></button>
                        <button onClick={() => editTodo(index)}><i class="fa-solid fa-pen-to-square"></i></button>
                    </li>
                })}
            </ul>
        </div>
    )
}