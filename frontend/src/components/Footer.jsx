import React from 'react'

const Footer = ( {completedTasksCount = 0, activeTasksCount = 0}) => {
  return <>
  {completedTasksCount + activeTasksCount > 0 && (
    <div className = "text-center">
      <p className = "text-muted-foreground"> 
        {
          completedTasksCount > 0 && (
            <>  
            Great! You completed {completedTasksCount} tasks
            {activeTasksCount > 0 &&
            `, there are ${activeTasksCount} tasks left, try your best!`
            }
            </>
          )
        }
        {
            completedTasksCount === 0 && activeTasksCount > 0 &&(
              <>
              Let's start finish {activeTasksCount} tasks!
              </>
            )
        }
      
      </p>

    </div>
  )}
  
  </>
}

export default Footer