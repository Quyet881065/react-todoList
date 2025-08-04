import { TodoItem } from "./TodoItem"

export const TodoList = ({todos, toggleDone, deleteTodo , updateTodo, categories}) =>{

    if(todos.length === 0){
        return <p className="text-muted-foreground">No todo found</p>
    }

    return (
        <div>
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} updateTodo={updateTodo} categories={categories}
                  toggleDone={toggleDone} deleteTodo={deleteTodo} />
            ))}
        </div>
    )
}