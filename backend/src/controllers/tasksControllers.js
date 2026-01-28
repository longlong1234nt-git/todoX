        import Task from "../models/Task.js";

        export const getAllTasks = async (req, res) => {

            const {filter = 'today'}  = req.query;
            //lấy time htai = đối tượng date 
            const now = new Date();
            //tạo biến startdate để tý nữa gán value cho nó
            let startDate;  

            switch(filter){
                case 'today':{
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()); //00:00 today
                    break;
                }
                case 'week': {
                    //tính monday trong week
                    const mondayDate = now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.mondayDate);
                    break;
                }
                case 'month': {
                    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                    break;
                }
                case 'all':
                    default:{
                        //case này k lọc j hết nên = null
                        startDate = null;
                    }
            }

            //tạo query để đưa vào mongose db, tức là lấy data dựa trên yêu cầu 
            //startDate có giá trị thì trả về createdAt .... k thfi trả về {}
            // gte = greater than or equal 
            const query = startDate ? { createdAt : {$gte : startDate}} : {};


            try{
                //task.find() dùng để lấy tất cả dữ liệu từ collection task
                // const tasks = await Task.find().sanitizeProjection({createdAt: -1});//-1 or desc stand for descent 

                // const activeCount = await Task.countDocuments({status: "active"});
                // const completeCount  = await Task.countDocuments({status: "completed"});

                //nhược điểm: 3 query trên mỗi cái tốn 1s, nếu thêm 1 bộ lọc cần lấy task hôm nay, lấy tasks thfi phải lọc 3 lần
                //nếu có nhiều vài chục nghìn data thfi rất waste of time 
                // giải pháp: chỉ lọc 1 lần và đếm số dựa trên task đã lọc 

                //trong moongo db có 1 solution name is aggregation pipeplines  (băng truyền tổng hợp) 
                // ưu điểm: mỗi bước có 1 pipeline riêng, run song song or step by step đều được 
                // kết qua cho bước trước sẽ đc dùng ở bước sau nghĩa là k cần chạy lại previous steps 

                //first tạo 1 biết save result, dùng aggregation pipelines để thao tác với bảng task trong moongo đb
                //aggregate nhận vào 1 array các bước handle data  , each phần tử in array là 1 đối tưởng, mỗi đối tượng là 1 bước 
                const result = await Task.aggregate([
                    //pipeline
                    { $match: query},
                    {
                        //facet là 1 branch, allow us to run alot of data song song ,then gom kết quá at the same time 
                        $facet :{
                            //pipeline trong nhánh cx có thể cần nhiều bước, nền cần 1 array để chứa danh sách các step đó 
                            tasks: [{$sort : {createdAt: -1}}], 
                            activeCount : [{$match: {status:"active"}},{$count:"count"}],
                            completeCount : [{$match: {status:"completed"}} , {$count:"count"}],
                            //cả 3 result này sẽ được trả về chung trong 1 object 
                            // và server chỉ cần gửi 1 query lên database thoi 
                        },
                    },
                ]);

                //lấy tasks sau khi sắp xếp 
                const tasks = result[0].tasks;
                //same , vì nó là 1 ar nền cần lấy ra first element, 
                //vì it can be a empty ar, so we need to check nó có pahri là undefine k

                const activeCount = result[0].activeCount[0]?.count || 0 ;//nếu k phải thì count , phải thì ar = 0
                const completeCount = result[0].completeCount[0]?.count || 0;




                res.status(200).json({tasks, activeCount, completeCount} );
                
            }catch(error){
                console.log("Lỗi getAllTasks", error);
                res.status(500).json({message: "ERROR!!!"})
            }
        };

        export const createTask = async (req, res) => {
            
            try{
                //lấy title từ client gửi lên từ request body
                //nhưng để đọc req.body thì cần phải qua middleware trong server.js
                const {title} = req.body;

                // Tạo object task mới. 
                // Vì key và value giống nhau (title: title) nên viết tắt là { title }
                const task = new Task({title});

                const newTask = await task.save();
                res.status(200).json(newTask);

            }catch(error){
                console.log("Lỗi createTask!", error);
                res.status(500).json({message: "ERROR!"})

            }
        };

        export const updateTask = async (req, res) => {
            try{
                //nhung varient can be updated
                const {title, status, completedAt} = req.body;
                //tao bien lay nv sau khi update để dễ test
                const updateTask = await Task.findByIdAndUpdate(
                    //lay id tu url
                    //Tham_số_1, // Điều kiện tìm kiếm (Tìm ai?)
            // Tham_số_2, // Dữ liệu cập nhật (Sửa cái gì?)
            // Tham_số_3  // Tùy chọn (Cấu hình trả về)
                    req.params.id,
                    {
                        title,
                        status,
                        completedAt
                    },
                    //tra ve gia trị sau khi update 
                    {new: true}
                );
                if(!updateTask){
                    return res.status(404).json({message: "The task does not exist~"});
                }
                res.status(200).json(updateTask);



            }catch(error){
                console.log("Lỗi updateTask", error);
                res.status(500).json({message: "ERROR!!!"})

            }
        };

        export const deleteTask = async (req, res) => {
            try {
                const deleteTask = await Task.findByIdAndDelete(req.params.id);

                if(!deleteTask){
                    return res.status(404).json({message:"The task does not exist!"});
                }

                res.status(200).json(deleteTask);

            }catch (error){
                console.log("Lỗi deleteTask",error);
                res.status(500).json({message: "ERROR"});

            }
        };