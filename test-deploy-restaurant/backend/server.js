const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const foods = [
  { id: 1, name: 'Cơm gà sốt tiêu', price: 45000, category: 'Món chính' },
  { id: 2, name: 'Mì Ý bò bằm', price: 55000, category: 'Món chính' },
  { id: 3, name: 'Trà đào cam sả', price: 30000, category: 'Đồ uống' },
  { id: 4, name: 'Bánh flan', price: 20000, category: 'Tráng miệng' }
];

let orders = [];

app.get('/', (req, res) => {
  res.json({
    message: 'Backend deploy thành công!',
    status: 'OK',
    time: new Date().toISOString()
  });
});

app.get('/api/foods', (req, res) => {
  res.json({ success: true, data: foods });
});

app.get('/api/orders', (req, res) => {
  res.json({ success: true, data: orders });
});

app.post('/api/orders', (req, res) => {
  const { tableNumber, items } = req.body;

  if (!tableNumber || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng nhập số bàn và danh sách món.'
    });
  }

  const newOrder = {
    id: orders.length + 1,
    tableNumber,
    items,
    status: 'Đang chờ xử lý',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  res.status(201).json({
    success: true,
    message: 'Tạo đơn hàng thành công!',
    data: newOrder
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
