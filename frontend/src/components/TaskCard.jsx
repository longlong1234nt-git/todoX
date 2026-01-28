import React, { useState } from 'react'
import { Card } from './ui/card';
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from 'lucide-react';
import { Button } from './ui/button'
import { Input } from './ui/input';
import { cn } from '@/lib/utils';
import api from '@/lib/axios';
import { toast } from 'sonner';

const TaskCard = ({ task, index, handleTaskChanged }) => {
  

  //state qly trạng thái edit 
  const [isEditting, setIsEditting] = useState(false)
  const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");//if task.title = null or undefine => chuỗi rỗng""

  //khi delete task thfi cần phải biết id => phải có tham số task id 
  const deleteTask = async (taskId) => {

    try{
      //api delete
      await api.delete(`/tasks/${taskId}`);
      toast.success("Success!");
      handleTaskChanged();

    }catch(error){
      console.error("Error when delete task!", error);
      toast.error("Error when delete task!");

    }

  }
//why use arrow function 
  const toggleTaskCompleteButton = async () => {
    try{
      if(task.status === 'active'){
        await api.put(`/tasks/${task._id}`, {
          status : "completed",
          completedAt : new Date().toISOString(),
        });

        toast.success(`${task._id} completed!`)
      }else {
        await api.put(`/tasks/${task._id}`, {
          status: "active",
          completedAt: null,
        });
        toast.success(`${task._id} was transformed into active`)
      }
      handleTaskChanged();
    }catch(error){

      console.error("Error when change task's status", error);
      toast.error("Error when change task's status");
    }

  }

  const handleKeyPress = (event) => {
    if(event.key === 'Enter'){
      updateTask();
    }
  }

  const updateTask = async () => {
    try{
      //hàm này chỉ chạy khi client nhấn enter, so mình cần thoát khỏi chế độ edit
      setIsEditting(false);
      //update dựa trên id 
      await api.put(`/tasks/${task._id}`,{
        title: updateTaskTitle 
      });
      toast.success(`Update successfully, already change into ${updateTaskTitle}`);

      //gọi để gọi lại ds task
      handleTaskChanged();

    }catch(error){

      console.error("Error when update task", error);
      toast.error("Error when update task!");
    }
  }



  return (
    <Card className={cn("p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group ",
      task.status === 'completed' && 'opacity-75'
    )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4">
        <Button
        //nut tron
          variant="ghost"
          size="icon"
          className={cn(
            "shrink-0 size-8 rounded-full transition-all duration-200",
            task.status === "completed" ? "text-success hover:text-success/80" :
              "text-muted-foreground hover:text-primary"
          )}
          onClick = {toggleTaskCompleteButton}
        >
          {task.status === 'completed' ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <Circle className="size-5" />
          )}

        </Button>

        <div className="flex-1 min-w-0" >
          {isEditting ? (
            <Input
              placeholder='What do you have to do?'
              className='flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20'
              type = "text"
              value = {updateTaskTitle}
              onChange= {(e) => setUpdateTaskTitle(e.target.value)}
              onKeyPress = {handleKeyPress}
              //sự kiện này sẽ launch when client press on the outside of the range of ô input
              onBlur={() => {
                //để hiện lại thể p 
                setIsEditting(false)
                //reset lại giá trị ban đầu
                setUpdateTaskTitle(task.title || '')
              }}
            />
          ) : (
            <p className={cn("text-base transition-all duration-200",
              task.status === 'completed' ?
                "line-through text-muted-foreground" :
                "text-foreground"

            )}>
              {task.title}
            </p>
          )}

                  {/*Ngày tạo và ngày hoàn thành*/}
        <div className="flex items-center gap-2 mt-1">
          <Calendar className='size-3 text-muted-foreground' />
          <span className='text-xs text-muted-foreground'>
            {
              new Date(task.createdAt).toLocaleString()
            }
            </span>
            {task.completedAt && (
              //them 1 dau gach ngang (the span)
              <>
                <span className="text-xs text-muted-foreground"> - </span>
                <Calendar className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {
                    new Date(task.completedAt).toLocaleString()
                  }
                </span>
              </>
            )}


        </div> 

        </div>


        <div className="hidden gap-2 group-hover:inline-flex animate-sline-up">
          

          <Button
          //nút edit
            variant="ghost"
            size="icon"
            className="shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick ={() => {
              //hiển thị ô nhập
              setIsEditting(true)
              setUpdateTaskTitle(task.title || '')
            }}

          >
            <SquarePen className="size-4" />



          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive"
            //liên kết nút xóa với hàm deleteTask
            onClick = {() =>  deleteTask(task._id)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>

      </div>
    </Card>
  )
}

export default TaskCard