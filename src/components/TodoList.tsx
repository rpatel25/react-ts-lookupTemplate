
import React from 'react'

type Todo = { id: number; title: string }
type Props = { todos: Todo[] }

const TodoList: React.FC<Props> = ({ todos }) => (
  <div>
    <h3>Todo List</h3>
    <ul>
      {todos.map(todo => <li key={todo.id}>{todo.title}</li>)}
    </ul>
  </div>
)

export default TodoList
