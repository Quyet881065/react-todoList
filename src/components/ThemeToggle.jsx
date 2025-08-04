import { useState } from "react"
import { Button } from "./ui/button"
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () =>{
        if(isDarkMode){
            setIsDarkMode(false);
            document.documentElement.classList.remove('dark');
        }else{
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        }
    }
    return (
        <div className="flex">
            <Button className={cn("fixed top-5 right-30 cursor-pointer")} onClick={toggleTheme}>
                {isDarkMode ?
                    <Sun />
                    :
                    <Moon />
                }
            </Button>
        </div>
    )
}