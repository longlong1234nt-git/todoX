import {Toaster} from "sonner";
import {BrowserRouter ,Routes ,Route} from "react-router";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";

//bọc bằng browser router để bật routing cho react
//routes chứa list route
function App() {
  return<>
  <Toaster richColors/>
  
  <BrowserRouter>

  <Routes>

      <Route
      // nghĩa là trang chủ
      path = "/"
      element = {<HomePage/>}

      
      />
      <Route
      // * Bất kỳ đường dẫn nào k khớp thì sẽ do cái này
      path="*"
      element ={<NotFound/>}
      />




  </Routes>


  </BrowserRouter>





  </>
  
}

export default App
