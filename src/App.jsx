
import { use, useEffect, useState } from 'react'
import './App.css'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { TodoForm } from './components/TodoForm'
import { CategoryFilter } from './components/CategoryFilter'
import { TodoList } from './components/TodoList'
import { ThemeToggle } from './components/ThemeToggle'
//import { useLocalStorage } from './hooks/useLocalStorage';

function App() {

  const [todos, setTodos] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("todos"));
      // Chuyển đổi chuỗi JSON thành kiểu mảng javascript
      return stored || [];
    } catch (error) {
      console.log(error);
      return [];
    }
  });
  // Tao custom hooks
  //const [todos, setTodos] = useLocalStorage("todos", []);
  const [selectCategory, setSelectCategory] = useState("All");

  const categories = ['Work', 'Personal', 'Others'];

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    // chuyển todos kiểu mảng JavaScript thành chuỗi JSON string 
  }, [todos]);

  console.log(todos);

  const addTodo = ({ title, category }) => {
    const newTodo = {
      id: Date.now(),
      title,
      category,
      done: false
    }
    setTodos([...todos, newTodo])
  }

  const updateTodo = (id, newTitle, newCategory) => {
    setTodos(todos.map((todo) =>
      todo.id == id ? { ...todo, title: newTitle, category: newCategory } : todo
    )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((i) => i.id !== id))
  }

  const toggleDone = (id) => {
    setTodos(todos.map((t) => (t.id === id) ? { ...t, done: !t.done } : t))
    // done: !t.done: gán lại giá trị done thành ngược lại (true thành false, false thành true).
  }

  const filteredTodos = selectCategory === "All" ? todos : todos.filter((t) => t.category === selectCategory)



  return (
    <div>
      <ThemeToggle />
      <div className='flex justify-center items-center h-screen'>
        <div className='max-w-xl w-full'>
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Todo App , Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <TodoForm addToDo={addTodo} categories={categories} />
              <CategoryFilter categories={categories} selected={selectCategory} setSelected={setSelectCategory} />
              <TodoList todos={filteredTodos} toggleDone={toggleDone} deleteTodo={deleteTodo} updateTodo={updateTodo} categories={categories} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default App