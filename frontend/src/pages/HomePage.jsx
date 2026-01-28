import AddTask from '@/components/AddTask'
import DateTimeFilter from '@/components/DateTimeFilter'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import StatsAndFilters from '@/components/StatsAndFilters'
import TaskList from '@/components/TaskList'
import TaskListPagination from '@/components/TaskListPagination'
import React, {useEffect, useState} from 'react'
import axios from "axios";
import api from '@/lib/axios'
import { visibleTaskLimit } from '@/lib/data'
// pt = padding top
//mx-auto để tạo 1 container căn giữa màn hình  
//sm:flex-row , lên màn hình small sẽ xếp theo hàng ngnag 

const HomePage = () => {
  // buffer mean that chỗ để gom data lại sau đó mới xử lý tiếp 
  // sử dụng buffer ở đay hợp lý hơn list về data ở đây k phải là thứ mà client thấy ngay,
  // default of taskbuffer là empty array 
  const [taskBuffer, setTaskBuffer] = useState([]);

  //create state to save the value of activeCount and completeCount 
  const [activeTaskCount, setActiveTaskCount ] = useState(0);
  const [completeTaskCount, setCompleteTaskCount] = useState(0);

  const [filter,setFilter] = useState("all");
  //state qly giá trị mà user chọn trogn combobox
  const [ dateQuery, setDateQuery] = useState("today");
  const [ page, setPage ] = useState(1);


  //để hàm fetchTasks chạy mỗi khi trong load dùng useEffect
  //useEffect theo dõi 1 or nhiều state 
  // whenever danh sách trong dependence thay đôi thì nó sẽ chạy lại logic bên trong 
  // in case, dependence là empty array (tức là k follow state nào) thì useEffect chỉ chạy 1 lần duy nhất
 useEffect(() => {
  fetchTasks();
  //thêm datequery vào vì mỗi khi đổi bộ lọc thfi cần fetch data lại 
  }, [dateQuery]);

  useEffect(() => {
    setPage(1);
  }, [filter, dateQuery] );


//gọi apt là hàm async 
  const fetchTasks = async () => {
    try{
      //fetch (Shipper): Bạn gọi lệnh fetch, đưa cho nó cái địa chỉ (URL). Nó sẽ chạy đến nhà hàng, lấy bánh, và mang về cho bạn.
//goi api, url of backend 

//axios là 1 lib giúp gọi api ez hơn 

      // const res = await fetch("http://localhost:5001/api/tasks");
      //sau khi có res rồi thfi cần đọc json từ res      
       //const data = await res.json();

//axios trả về 1 đối tượng, trong đó data thực sự nằm trong res.data
      const res = await api.get(`/tasks?filter=${dateQuery}`);

      //khi gọi setTaskBuffer, web site sẽ tự re-render lại
      setTaskBuffer(res.data.tasks);

      setActiveTaskCount(res.data.activeCount);
      setCompleteTaskCount(res.data.completeCount);
      

      console.log(res.data);

    }catch(error){
      console.error("Error when access tasks", error);
      toast.error("Error when access tasks");
    }
  };

  const handleTaskChanged = () => {
    fetchTasks();
    //để hiển thị lại data cho đúng
  };

  const handleNext = () => {
    if(page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if(page > 1){
      //(prev) giá trị đầu vào => giá triij đầu ra muốn lưu lại 
      setPage((prev) => prev - 1);
    }
  } ;

  //di tới 1 trang bất kỳ
  const handlePageChange = (newPage) => {
    setPage(newPage);

  };
  //bieens
  //filter task list depend on state
  //k dung usestate ở đây thay vì biến vì bởi vì expect kết quả này được làm lại để lun chính xác 
  const filteredTasks = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
      return task.status === "active";
      case "completed":
      return task.status === "completed";
      //neeu k co trong 2 case tren, return true, tuc la k loc. j het 
      case "all":
      default: 
      return true;
    
    }
  }); 

  //hàm lấy ra nv on current page
  //slice() sẽ cắt từ vị trí bắt đầu đến trước vị trí kết thúc
  const visibleTasks = filteredTasks.slice(
    (page - 1) * visibleTaskLimit,
    page * visibleTaskLimit
  )

  if(visibleTasks.length === 0) {
    handlePrev();
  }

  //total trang = total task / total task hiển thị trên 1 trang
  //ceil là làm tròn vd 2.5 lên 3 
  const totalPages  = Math.ceil(filteredTasks.length / visibleTaskLimit);
 
  return (
    <div className="min-h-screen w-full bg-[#0f172a] relative">
  {/* Blue Radial Glow Background */}
  <div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `radial-gradient(circle 600px at 50% 50%, rgba(59,130,246,0.3), transparent)`,
    }}
  />
     {/* Your Content/Components */}
      <div className = "container pt-8 mx-auto relative z-10">
      <div className = "w-full max-w-2xl p-6 mx-auto space-y-6">

        <Header/>

        <AddTask handleNewTaskAdded = {handleTaskChanged }/>

        <StatsAndFilters
        activeTasksCount={activeTaskCount}
        completedTasksCount={completeTaskCount}
        filter={filter}
        setFilter={setFilter}
        />

        <TaskList 
        filteredTasks = {visibleTasks}
        filter = {filter}
        handleTaskChanged = {handleTaskChanged}
        />

        <div className = "flex flex-col items-center justify-center gap-6 sm:flex-row">
          <TaskListPagination
          handleNext={handleNext}
          handlePrev={handlePrev}
          handlePageChange={handlePageChange}
          page= {page}
          totalPages = {totalPages}
          />

          <DateTimeFilter
          dateQuery = {dateQuery}
          setDateQuery = {setDateQuery}
          />
        </div>

        <Footer
        activeTasksCount={activeTaskCount}
        completedTasksCount={completeTaskCount}
        />


      </div>
  </div>
</div>

    
   
    
  )
}

export default HomePage