import { useState } from "react"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";

export const TodoForm = ({addToDo, categories}) =>{
    const [title,setTitle] = useState("");
    const [category, setCategory] = useState(categories[0])
    console.log(title)

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(!title.trim())  // kiểm tra nếu title là chuỗi rỗng hoặc chỉ chứa khoảng trắng 
            return 
        addToDo({title, category});
        setTitle("");
    }

    return (
       <form className="mb-5 " onSubmit={handleSubmit}>
        <div className="flex gap-3">
            <Input placeholder="Enter todo ..." value={title}
              onChange={(e) => setTitle(e.target.value)} />
              <Select onValueChange={setCategory} defaultValue={category}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Select category"/>
                </SelectTrigger>
                <SelectContent>
                    {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                            {cat}
                        </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Button className="cursor-pointer p-5 bg-blue-500 hover:bg-blue-700" type="submit">Add</Button>
        </div>
       </form>
    )
}