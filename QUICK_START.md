# ⚡ COPY & PASTE COMMANDS - AgriSiri

## 🚀 FRONTEND ONLY (FASTEST START)

```bash
cd c:\Lumynix\agri-main && npm install && npm run dev
```

Then open: **http://localhost:3000**

---

## 🎨 VERIFY DARK MODE FIXED ✅

1. Click **🌙** icon (top right) → Page background goes BLACK
2. Click **☀️** icon → Page background goes WHITE  
3. Refresh page → Theme is remembered ✅

---

## 🤖 VERIFY AI ASSISTANT FIXED ✅

1. Navigate to `/assist` or any page/dashboard link
2. Page loads with gradient styling ✅
3. Type "hyy" → AI responds ✅

---

## 🔊 VERIFY SPEAKER FIXED ✅

1. Go to `/assist` page
2. Click **🔊** (green button) → Enabled
3. Ask "hyy" → Response reads aloud ✅
4. Click **🔇** (gray button) → Disabled
5. Ask question → NO sound ✅
6. Refresh page → State remembered ✅

---

## 🔌 WITH BACKEND (Node.js)

### Terminal 1 - Frontend:
```bash
cd c:\Lumynix\agri-main
npm run dev
```

### Terminal 2 - Backend:
```bash
cd c:\Lumynix\agri-main\backend
npm install
npm start
```

---

## 🔌 WITH BACKEND (Python/Django)

### Terminal 1 - Frontend:
```bash
cd c:\Lumynix\agri-main
npm run dev
```

### Terminal 2 - Backend:
```bash
cd c:\Lumynix\agri-main\backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```

---

## 🔌 WITH BACKEND (Python/FastAPI)

### Terminal 1 - Frontend:
```bash
cd c:\Lumynix\agri-main
npm run dev
```

### Terminal 2 - Backend:
```bash
cd c:\Lumynix\agri-main\backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## 🛑 STOP/RESTART

### Stop all:
```bash
Get-Process node | Stop-Process -Force
```

### Clean restart:
```bash
Get-Process node | Stop-Process -Force
Remove-Item c:\Lumynix\agri-main\.next -Recurse -Force -ErrorAction SilentlyContinue
cd c:\Lumynix\agri-main && npm run dev
```

---

## 📱 ALL WORKING PAGES

- http://localhost:3000 → Home
- http://localhost:3000/assist → AI Assistant ✅ FIXED
- http://localhost:3000/detect → Disease Detection
- http://localhost:3000/weather → Weather
- http://localhost:3000/market → Market Rates
- http://localhost:3000/schemes → Government Schemes
- http://localhost:3000/dashboard → Dashboard
- http://localhost:3000/profile → Profile
- http://localhost:3000/auth/login → Login
- http://localhost:3000/auth/signup → Signup

---

## ✨ DONE! App is ready to use! 🎉

