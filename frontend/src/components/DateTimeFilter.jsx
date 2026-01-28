import React, { useState } from 'react'
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {options} from "@/lib/data"

const DateTimeFilter = ({dateQuery,  setDateQuery}) => {

  const [open, setOpen] = useState(false);

  return (
    <div className = "flex justify-center mt-4">
          <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
        size ="lg"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className=""
        >
          {
            //date
            //arrow function có thể đc hiểu là Lấy cái đầu vào ở bên trái, xử lý và trả về kết quả ở bên phải
            dateQuery ? options.find((option) => option.value === dateQuery)?.label
            : option[0].label

            // giải thích code method find() tìm date trong mảng options, tìm được giá trị thì gán vào biến (option)
            // run code sau arrow function ktra giá trị value = với value trong mảng options, nếu k phải ktra lại và 
            
          }
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-50 p-0">
        <Command>
          <CommandList>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    setDateQuery(currentValue);
                    setOpen(false);
                  }}
                >
                  {option.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      dateQuery === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    </div>


  )
}

export default DateTimeFilter