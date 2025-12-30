import React, { useState, useEffect } from 'react';

const SensorData = () => {
  // 1. State lưu dữ liệu cảm biến
  const [data, setData] = useState({ temp: 0, hum: 0 });
  
  // 2. State lưu trạng thái cái Quạt (False = Tắt, True = Bật) -> Mới thêm
  const [isFanOn, setIsFanOn] = useState(false);

  // Giả lập dữ liệu tự nhảy
  useEffect(() => {
    const interval = setInterval(() => {
      const newTemp = Math.floor(Math.random() * (40 - 20) + 20);
      const newHum = Math.floor(Math.random() * (90 - 40) + 40);
      setData({ temp: newTemp, hum: newHum });
    }, 2000); 
    return () => clearInterval(interval);
  }, []);

  // Hàm xử lý khi bấm nút -> Mới thêm
  const toggleFan = () => {
    setIsFanOn(!isFanOn); // Đang bật thành tắt, đang tắt thành bật
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h2>HỆ THỐNG GIÁM SÁT & ĐIỀU KHIỂN</h2>
      
      {/* KHU VỰC HIỂN THỊ */}
      <div style={{ 
          border: '2px solid #333', padding: '20px', margin: '20px auto', width: '300px', borderRadius: '15px',
          backgroundColor: data.temp > 30 ? '#ffcccc' : '#ccffcc', transition: '0.5s'
      }}>
        <h1>{data.temp}°C</h1>
        <p>Độ ẩm: <b>{data.hum}%</b></p>
      </div>

      {/* KHU VỰC ĐIỀU KHIỂN -> Mới thêm */}
      <div style={{ border: '2px dashed #333', padding: '20px', width: '300px', margin: '0 auto', borderRadius: '15px' }}>
        <h3>Trạng thái Quạt: {isFanOn ? <span style={{color:'green'}}>ĐANG CHẠY 🟢</span> : <span style={{color:'gray'}}>ĐANG TẮT ⚫</span>}</h3>
        
        {/* Nút bấm */}
        <button 
          onClick={toggleFan}
          style={{
            padding: '15px 30px',
            fontSize: '18px',
            cursor: 'pointer',
            backgroundColor: isFanOn ? '#f44336' : '#2196f3', // Bật thì nút đỏ (để tắt), Tắt thì nút xanh (để bật)
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          {isFanOn ? "TẮT QUẠT NGAY" : "BẬT QUẠT LÊN"}
        </button>
      </div>
    </div>
  )
}

export default SensorData