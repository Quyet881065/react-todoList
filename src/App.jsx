
import { use, useState } from 'react'
import './App.css'
import { Button } from './components/ui/button'
import { Card, CardContent } from './components/ui/card'
import { Input } from './components/ui/input'

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingInput, setEditingInput] = useState("");
  console.log(taskInput)

  const addTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { title: taskInput }])
      setTaskInput("");
    }
  }

  const startEditing = (index) =>{
    setEditingIndex(index);
    setEditingInput(tasks[index].title);
  }

  const updateTask = () => {
  if (editingInput.trim()) {
    const updatedTasks = [...tasks];
    updatedTasks[editingIndex].title = editingInput;
    setTasks(updatedTasks);
    setEditingIndex(null);
    setEditingInput("");
  }
};
const deleteTask = (index) => {
  const updatedTasks = tasks.filter((_, i) => i !== index);
  setTasks(updatedTasks);
};



  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
      <Card>
        <CardContent className='p-6 space-y-5 w-100'>
          <h1 className='text-2xl font-bold text-center'>Todo List</h1>
          <div className='flex space-x-2 '>
            <Input placeholder="Enter a task..." onChange={(e) => setTaskInput(e.target.value)} value={taskInput} />
            <Button className="cursor-pointer" onClick={addTask}>Add</Button>
          </div>
          <div>
            {tasks.map((task, index) => (
              <div className='flex items-center bg-white p-2 rounded-md shadow'>
                {editingIndex === index ? (
                    <div>
                      <Input onChange={(e) => setEditingInput(e.target.value)} value={editingInput}/>
                      <Button onClick={updateTask}>Save</Button>
                      <Button>Cancel</Button>
                    </div>
                ): (

                <div key={index} className='flex items-center w-full'>
                  <span className='flex-grow'>{task.title}</span>
                  <div className='space-x-2'>
                    <Button className="bg-blue-500 hover:bg-blue-300 cursor-pointer" onClick={() => startEditing(index)}>Update</Button>
                    <Button variant="outline" className='text-red-500 border-red-500 hover:bg-red-100 cursor-pointer'
                      onClick={() => deleteTask(index)}>Delete</Button>
                  </div>
                </div>
                )
              
              }
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
