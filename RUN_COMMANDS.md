# ⚡ ULTIMATE COPY & PASTE GUIDE - AgriSiri

## 🚀 JUST RUN THIS (Frontend Only - Fastest)

```bash
cd c:\Lumynix\agri-main && npm install && npm run dev
```

**Then open:** http://localhost:3000

**That's it!** ✅

---

## 🔄 IF YOU WANT TO RESTART

```bash
Ctrl + C
```

Then:
```bash
npm run dev
```

---

## 🧹 IF SERVER IS STUCK

```bash
Get-Process node | Stop-Process -Force
```

Then:
```bash
npm run dev
```

---

## 🗑️ COMPLETE CLEAN RESTART

```bash
Get-Process node | Stop-Process -Force; Remove-Item c:\Lumynix\agri-main\.next -Recurse -Force -ErrorAction SilentlyContinue; cd c:\Lumynix\agri-main && npm run dev
```

---

## 🔌 WITH NODE.JS/EXPRESS BACKEND

### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main && npm run dev
```

### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend && npm install && npm start
```

**Frontend:** http://localhost:3000  
**Backend:** http://localhost:5000

---

## 🔌 WITH PYTHON/DJANGO BACKEND

### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main && npm run dev
```

### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && python manage.py runserver
```

**Frontend:** http://localhost:3000  
**Backend:** http://localhost:8000

---

## 🔌 WITH PYTHON/FASTAPI BACKEND

### Terminal 1 (Frontend):
```bash
cd c:\Lumynix\agri-main && npm run dev
```

### Terminal 2 (Backend):
```bash
cd c:\Lumynix\agri-main\backend && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && uvicorn main:app --reload
```

**Frontend:** http://localhost:3000  
**Backend:** http://localhost:8000

---

## 🏗️ BUILD FOR PRODUCTION

```bash
cd c:\Lumynix\agri-main && npm run build && npm start
```

---

## 🔍 CHECK FOR ERRORS

```bash
cd c:\Lumynix\agri-main && npm run build
```

---

## 🎨 VERIFY FIXES

### Dark Mode:
1. Click 🌙 → Background turns BLACK ✅
2. Click ☀️ → Background turns WHITE ✅
3. Refresh F5 → Theme remembered ✅

### AI Assistant:
1. Navigate `/assist` → Page loads ✅
2. Type "hyy" → AI responds ✅

### Speaker:
1. Click 🔊 → Green ✅
2. Ask question → Reads aloud ✅
3. Click 🔇 → Gray ✅
4. Ask question → Silent ✅
5. Refresh F5 → State remembered ✅

---

## 📊 PORT STATUS

| Service | Port | Command |
|---------|------|---------|
| Frontend | 3000 | `npm run dev` |
| Node Backend | 5000 | `npm start` |
| Django/FastAPI | 8000 | `runserver` / `uvicorn` |

---

## 🆘 HELP!

| Problem | Fix |
|---------|-----|
| Port in use | `Get-Process node \| Stop-Process -Force` |
| Dark mode not saving | Clear cache: Ctrl+Shift+Delete |
| Pages not loading | Delete `.next` folder and restart |
| Backend won't connect | Check URL in .env file |

---

## 📁 KEY FILES

```
c:\Lumynix\agri-main\
├── src/app/
│   ├── page.tsx (Home)
│   ├── assist/page.tsx (AI Assistant - FIXED ✅)
│   ├── components/Navbar.tsx (Theme toggle - FIXED ✅)
│   ├── globals.css (Dark mode - FIXED ✅)
│   ├── layout.tsx (Root layout - FIXED ✅)
│   └── providers.tsx (Theme provider)
├── package.json
└── QUICK_START.md (this file)
```

---

## ✨ ALL FIXED

✅ Dark mode now changes background  
✅ AI Assistant page renders  
✅ Speaker state persists  
✅ All pages accessible  

**Ready to use!** 🚀

