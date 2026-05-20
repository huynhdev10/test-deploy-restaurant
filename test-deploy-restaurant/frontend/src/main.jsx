import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchFoods = async () => {
    try {
      const res = await fetch(`${API_URL}/api/foods`);
      const result = await res.json();
      setFoods(result.data || []);
    } catch (error) {
      setMessage('Không kết nối được backend. Kiểm tra VITE_API_URL hoặc server backend.');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/api/orders`);
      const result = await res.json();
      setOrders(result.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const createTestOrder = async () => {
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber: 'Bàn 01',
          items: [
            { foodId: 1, name: 'Cơm gà sốt tiêu', quantity: 2 },
            { foodId: 3, name: 'Trà đào cam sả', quantity: 1 }
          ]
        })
      });

      const result = await res.json();
      setMessage(result.message);
      fetchOrders();
    } catch (error) {
      setMessage('Tạo đơn thất bại. Backend chưa chạy hoặc sai API URL.');
    }
  };

  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  return (
    <div className="page">
      <header className="hero">
        <nav>
          <div className="logo">GOURMET</div>
          <div className="nav-links">
            <span>Trang chủ</span>
            <span>Menu</span>
            <span>Đơn hàng</span>
          </div>
        </nav>

        <div className="hero-content">
          <p className="badge">Test Deploy Website</p>
          <h1>Ứng dụng quản lý đơn nhà hàng</h1>
          <p>
            Frontend React kết nối Backend Express. Dùng để test deploy lên server.
          </p>
          <button onClick={createTestOrder}>Tạo đơn hàng test</button>
        </div>
      </header>

      <main>
        {message && <div className="message">{message}</div>}

        <section className="section">
          <h2>Danh sách món ăn từ Backend</h2>
          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <div className="grid">
              {foods.map((food) => (
                <div className="card" key={food.id}>
                  <span>{food.category}</span>
                  <h3>{food.name}</h3>
                  <p>{food.price.toLocaleString('vi-VN')}đ</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <h2>Đơn hàng test</h2>
          {orders.length === 0 ? (
            <p>Chưa có đơn hàng. Bấm “Tạo đơn hàng test”.</p>
          ) : (
            <div className="orders">
              {orders.map((order) => (
                <div className="order" key={order.id}>
                  <strong>#{order.id} - {order.tableNumber}</strong>
                  <p>Trạng thái: {order.status}</p>
                  <p>Số món: {order.items.length}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
