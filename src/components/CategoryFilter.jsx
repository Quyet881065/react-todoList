import { cn } from "@/lib/utils"
import { Button } from "./ui/button"

export const CategoryFilter = ({ categories, selected, setSelected }) => {
    return (
        <div>
            <Button   variant="ghost" // ✅ override style mặc định
                className= {cn("border cursor-pointer", selected === "All" ? "bg-blue-500 text-white hover:bg-blue-500" : "bg-white text-black hover:bg-blue-100")}
                onClick={() => setSelected("All")}>
                All
            </Button>
            {categories.map((cat) => (
                <Button  variant="ghost" // ✅ override style mặc định
                    key={cat}
                    onClick={() => setSelected(cat)}
                    className= {cn("border cursor-pointer transition-colors duration-200 ", selected === cat ? "bg-blue-500 text-white hover:bg-blue-500" : "bg-white text-black hover:bg-blue-100")}
                >
                    {cat}
                </Button>
            ))}
        </div>
    )
}