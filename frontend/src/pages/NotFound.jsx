import React from 'react'

const NotFound = () => {
  return (
    <div className = "flex  flex-col items-center justify-center min-h-screen text-center bg-slate-50">
        <img src="404_NotFound.png" alt="not found" className = "max-w-full mb-6 w-96"/>
        <p className = "text-xl font-semibold">
          You are coming inside the banned zone 🏴‍☠️
        </p>
          


        <a href="/" className = "inline-block px-6 py-3 mt-6 font-medium text-white transition shawdow-md bg-primary rounded-2xl hover:bg-primary-dark ">Back to home!</a>
      
      </div>
  )
}

export default NotFound
//flex flex-col sắp xếp phần tử con theo cột
//items-center justify-center căn giữa cả ngang lẫn dọc
//min-h-screen chiều của khối này bằng tối thiểu height of screen 
//max-w-full ảnh k vược quá khung mb= margin botton , 
//text-xl chữ to hơn, font-semibold chữ đậm

//inline-block : show as a block 
//transition hiệu ứng khi hover 
// 