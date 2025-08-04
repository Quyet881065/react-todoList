import { useState } from "react"
import { Button } from "./ui/button"
import { Checkbox } from "./ui/checkbox"
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";


export const TodoItem = ({ todo, toggleDone, deleteTodo, updateTodo, categories }) => {
    const [editingId, setEditingId] = useState(null);
    const [newTitle, setNewTitle] = useState(todo.title);
    const [newCategory, setNewCategory] = useState("");


    return (
        <div className="flex justify-between items-center py-2 border-b">
            {editingId === todo.id ? (
                <form onSubmit={(e) => {
                    e.preventDefault();
                    updateTodo(todo.id, newTitle, newCategory);
                    setEditingId(null);
                }
                } className="mt-10 flex justify-between w-full gap-10">
                    <Input placeholder="Task Editing ..." value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)} />
                    <Select onValueChange={setNewCategory} defaultValue={newCategory}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Select New Category" />
                        </SelectTrigger>
                        <SelectContent >
                            {categories.map((c) => (
                                <SelectItem key={c} value={c}>
                                    {c}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <div className="flex gap-2">
                        <Button className="cursor-pointer bg-blue-500 hover:bg-blue-400" type="submit">Save</Button>
                        <Button className="bg-red-500 text-white cursor-pointer hover:bg-red-400" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                    </div>
                </form>
            ) : (
                <div className="flex items-center w-full  ">
                    <div className="flex items-center space-x-3">
                        <Checkbox checked={todo.done} onCheckedChange={() => toggleDone(todo.id)} />
                        <span className={todo.done ? "line-through text-gray-400" : ""}>
                            {todo.title}
                            <span className="text-sm text-muted-foreground">[{todo.category}]</span>
                        </span>
                    </div>
                    <div className="ml-auto space-x-2">
                        <Button className="cursor-pointer bg-orange-500 hover:bg-orange-500" size="sm" onClick={() => setEditingId(todo.id)}>Update</Button>
                        <Button className="bg-red-500 hover:bg-red-500 cursor-pointer" size="sm" onClick={() => deleteTodo(todo.id)} >Delete</Button>
                    </div>
                </div>
            )
            }
        </div>
    )
}