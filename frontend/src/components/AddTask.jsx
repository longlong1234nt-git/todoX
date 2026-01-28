import React, { useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Plus } from 'lucide-react'
import { Button } from './ui/button'
import axios from 'axios'
import { toast } from 'sonner'
import api from '@/lib/axios'

const AddTask = ({handleNewTaskAdded}) => {

  //first, cần save giá trị mà client gõ trong input 
  const [newTaskTitle, setNewTaskTitle] = useState("");

  //hàm gửi request lên sv để tạo 1 new task 
  const addTask = async () => {
    //ktra ng dùng có nhập j chưa 
    if(newTaskTitle.trim()){
      try{
        await api.post("/tasks", {title:newTaskTitle}); //gửi 1 đối tượng có title = newtasktitle

        toast.success(`The ${newTaskTitle} task are just added!`);
         
        //thông báo với component cha người dùng mới tạo task, để web render lại cái task mới
        //cần thêm 1 prop , đay là hàm callback gọi từ cha xuống con, chỉ cần thông báo cho component cha biết
        //còn logic xử lý như nào thì tuỳ component cha 
        handleNewTaskAdded();


      }catch(error){
        console.error("Error take place when adding new task.", error);
        toast.error("Error take place when adding a new task.");

      }
      //dù thành công or thất bại thì vẫn set input về empty
      setNewTaskTitle("");

    }else{
      toast.error("You have to write the content of task"); 
    }
  }

  const handleKeyPress = (event) => {
//trong react mỗi khi có sự kiện happen, react sẽ automatically truyền một đối tượng đại diện cho sự kiện đó vào hàm
// handler
//đối tượng event này chứa nhiều info, có thể là phím nào được bấm, có dùng tổ hợp phím không 
//event.key tên của phím vừa đc bấm vd bấm a event.key === a
    if(event.key === "Enter"){
      // nhấn vào enter gọi lun hàm addTask() thay vì click on button
      addTask();
    }

  }



  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="text"
          placeholder="What do we do?"
          className="h-12 text-base black sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"

          //kết nối content trong ô nhập với state newTaskTitle
          value={newTaskTitle}

          //hàm callback
          //onChange là để update nội dung theo đúng nội dung input 
          //value kiểm tra đúng nội dung hiện thị trong ô input    
          onChange={(even) => setNewTaskTitle(even.target.value)}
          //khi client ấn tạo task thì ô về lại empty, cho nên cần gán giá trị vallue = state để reset task thì ô rs lun
          
          onKeyPress = {handleKeyPress}
          //đây là 1 event handler in react nnos sẽ run khi client gõ bất kỳ phím nào trong ô input 
        />
        <Button
          varient="gradient"
          size="xl"
          className="px-6"
          //connect adding button with hàm add task
          onClick = {addTask}
          disabled = {!newTaskTitle.trim()}
        >
          <Plus
            className="size-5"
          />
          Adding
        </Button>
      </div>

    </Card>
  )
}

export default AddTask