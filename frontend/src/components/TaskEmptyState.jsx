import React from 'react'
import { Card } from './ui/card'
import { Circle } from 'lucide-react'

const TaskEmptyState = ({filter}) => {
  return (
    <Card className = "p-8 text-center border-0 bg-gradient-card shadow-custom-md">
        <div className = "space-y-3">

            <Circle className = "mx-auto size-12 text-muted-foreground"/>
            <div>

                <h3 className = "font-medium text-foreground">
                    {
                        filter === 'active' ? 
                         "No task are currently being do" :
                         filter === 'complete' ?
                         "No task have been completed yet":
                         "No task have been created yet"
                    }

                </h3>
                <p className = "text-sm text-muted-foreground">

                    {filter === 0 ? "Plz create a task in order to start" :
                    `Go to "All" to see other tasks ${filter === 'active' ? "completed" : "in process"}` }
                </p>
            </div>

        </div>
        
    </Card>
  )
}

export default TaskEmptyState