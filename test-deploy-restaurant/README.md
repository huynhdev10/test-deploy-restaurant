# Test Deploy Website Restaurant

Project mẫu gồm:
- `backend`: Node.js + Express API
- `frontend`: React + Vite gọi API backend

## Chạy local

### 1. Chạy backend
```bash
cd backend
npm install
npm run dev
```
Backend chạy tại: `http://localhost:5000`

### 2. Chạy frontend
Mở terminal khác:
```bash
cd frontend
npm install
npm run dev
```
Frontend chạy tại: `http://localhost:5173`

## Biến môi trường frontend
File `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```
Khi deploy frontend, đổi thành link backend thật, ví dụ:
```env
VITE_API_URL=https://your-backend.onrender.com
```

## API test
- `GET /` kiểm tra backend
- `GET /api/foods` lấy danh sách món ăn
- `POST /api/orders` tạo đơn hàng mẫu
