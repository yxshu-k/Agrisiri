# 🔌 BACKEND SETUP GUIDE - AgriSiri

## 📋 Pre-Check: Does Your Project Have a Backend?

### Check if backend folder exists:
```bash
# On Windows PowerShell
ls c:\Lumynix\agri-main\backend
ls c:\Lumynix\agri-main\server
ls c:\Lumynix\agri-main\api
```

If any of these folders exist with files like:
- `server.js` or `index.js`
- `requirements.txt`
- `package.json` 
- `manage.py` (Django)

Then you have a backend to set up.

---

## 🔧 BACKEND SETUP INSTRUCTIONS

### **IF Backend is Node.js/Express:**

#### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main
npm run dev
```

#### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend
npm install
npm start
```

Or if using nodemon for auto-reload:
```bash
npm run dev
```

Backend typically runs on: `http://localhost:5000` or `http://localhost:8000`

---

### **IF Backend is Python (Django):**

#### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main
npm run dev
```

#### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend

# Create virtual environment (first time only)
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run Django server
python manage.py runserver
```

Backend runs on: `http://localhost:8000`

---

### **IF Backend is Python (FastAPI):**

#### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main
npm run dev
```

#### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend

# Create virtual environment
python -m venv venv

# Activate
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run FastAPI
uvicorn main:app --reload
```

Backend runs on: `http://localhost:8000`

---

## 🚀 COMPLETE DUAL-TERMINAL SETUP

### **Terminal Configuration:**

**📱 TERMINAL 1 - FRONTEND (Port 3000)**
```bash
cd c:\Lumynix\agri-main
npm run dev
```

**🔌 TERMINAL 2 - BACKEND (Port 5000 or 8000)**
```bash
# Option A: Node.js
cd c:\Lumynix\agri-main\backend
npm start

# Option B: Django
cd c:\Lumynix\agri-main\backend
venv\Scripts\activate && python manage.py runserver

# Option C: FastAPI
cd c:\Lumynix\agri-main\backend
venv\Scripts\activate && uvicorn main:app --reload
```

---

## 🔄 Environment Variables

### Frontend (.env.local):
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

### Backend (.env):
```
DATABASE_URL=your_database_connection_string
SECRET_KEY=your_secret_key
ALLOWED_HOSTS=localhost,127.0.0.1
DEBUG=True
```

---

## 📡 API Integration Checklist

- [ ] Backend API endpoints are defined
- [ ] CORS enabled for localhost:3000
- [ ] Environment variables configured
- [ ] Database migrations run (if using Django)
- [ ] API documentation ready (Swagger/Postman)
- [ ] Error handling implemented

---

## 🔍 VERIFY BACKEND IS RUNNING

### Check if backend server responds:
```bash
# PowerShell
Invoke-WebRequest http://localhost:5000/health
# or
Invoke-WebRequest http://localhost:8000/api/health
```

Should return HTTP 200 if backend is running.

---

## 🛑 STOP SERVERS

### Frontend:
```bash
Ctrl + C (in terminal 1)
```

### Backend:
```bash
Ctrl + C (in terminal 2)
```

### Kill all remaining processes:
```bash
Get-Process node | Stop-Process -Force
Get-Process python | Stop-Process -Force
```

---

## 🐛 TROUBLESHOOTING

**Q: Backend won't start?**
A: Check if port is in use. Change port in backend config or kill process:
```bash
Get-Process -Name python | Stop-Process -Force
```

**Q: CORS errors?**
A: Ensure backend has CORS enabled for:
```javascript
// Express
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

**Q: Database connection errors?**
A: Verify DATABASE_URL in .env file

**Q: API not responding?**
A: Check if backend terminal shows errors. Verify endpoints match frontend API calls.

---

## 📊 Port Reference

| Service | Default Port | Status |
|---------|------------|--------|
| Frontend (Next.js) | 3000 | 🟢 Production |
| Backend (Express) | 5000 | 🔵 Development |
| Backend (Django) | 8000 | 🔵 Development |
| Database (PostgreSQL) | 5432 | 🔴 Local only |
| Database (MongoDB) | 27017 | 🔴 Local only |

---

## ✨ WHEN BOTH RUNNING

Frontend at: `http://localhost:3000`  
Backend at: `http://localhost:5000` or `http://localhost:8000`

Both should be accessible and communicating! ✅

