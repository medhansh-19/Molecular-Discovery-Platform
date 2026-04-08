# 🧬 MOLECULAR DISCOVERY PLATFORM - DOWNLOAD GUIDE

## ⚡ QUICK START (3 STEPS)

### 1. Download All Files
Look for files starting with these prefixes and download them:

**Backend Files:**
- `BACKEND-main.py` → Save as `backend/main.py`
- `BACKEND-requirements.txt` → Save as `backend/requirements.txt`

**Frontend Files:**
- `FRONTEND-package.json` → Save as `frontend/package.json`
- `FRONTEND-SRC-App.jsx` → Save as `frontend/src/App.jsx`
- `FRONTEND-COMPONENT-SearchBar.jsx` → Save as `frontend/src/components/SearchBar.jsx`
- `FRONTEND-COMPONENT-MoleculeViewer3D.jsx` → Save as `frontend/src/components/MoleculeViewer3D.jsx`
- `FRONTEND-COMPONENT-PropertyDisplay.jsx` → Save as `frontend/src/components/PropertyDisplay.jsx`
- `FRONTEND-COMPONENT-FunctionalGroupDisplay.jsx` → Save as `frontend/src/components/FunctionalGroupDisplay.jsx`
- `FRONTEND-COMPONENT-LoadingSpinner.jsx` → Save as `frontend/src/components/LoadingSpinner.jsx`
- `FRONTEND-COMPONENT-ErrorAlert.jsx` → Save as `frontend/src/components/ErrorAlert.jsx`
- `FRONTEND-SERVICE-api.js` → Save as `frontend/src/services/api.js`

**Configuration Files:**
- See `FRONTEND-ALL-CONFIG-FILES.md` for all config file contents
- Copy each section into the appropriate file

### 2. Create Folder Structure
```bash
mkdir -p molecular-discovery-app/backend
mkdir -p molecular-discovery-app/frontend/src/components
mkdir -p molecular-discovery-app/frontend/src/services
```

### 3. Setup & Run

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

**Frontend (new terminal):**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

**Open:** http://localhost:3000

---

## 📦 COMPLETE FILE LIST

### Backend (2 files)
1. `BACKEND-main.py` - API server (300+ lines)
2. `BACKEND-requirements.txt` - Python dependencies

### Frontend Source (9 files)
1. `FRONTEND-SRC-App.jsx` - Main application
2. `FRONTEND-COMPONENT-SearchBar.jsx` - Search interface
3. `FRONTEND-COMPONENT-MoleculeViewer3D.jsx` - 3D viewer
4. `FRONTEND-COMPONENT-PropertyDisplay.jsx` - Properties display
5. `FRONTEND-COMPONENT-FunctionalGroupDisplay.jsx` - Groups display
6. `FRONTEND-COMPONENT-LoadingSpinner.jsx` - Loading state
7. `FRONTEND-COMPONENT-ErrorAlert.jsx` - Error handling
8. `FRONTEND-SERVICE-api.js` - API service
9. `FRONTEND-ALL-CONFIG-FILES.md` - All config files

### Configuration Files (in FRONTEND-ALL-CONFIG-FILES.md)
- package.json
- vite.config.js
- tailwind.config.js
- postcss.config.js
- index.html
- .env.example
- src/index.css
- src/main.jsx

---

## 🎯 ALTERNATIVE: Copy-Paste Method

If downloads fail, use these files:
1. `MASTER-ALL-CODE.md` - Contains ALL code in one place
2. `00-COMPLETE-SETUP-GUIDE.md` - Complete setup instructions

Copy each section and create files manually!

---

## ✅ VERIFICATION

After setup, test:

1. **Backend health:**
```bash
curl http://localhost:8000/health
# Should return: {"status":"healthy"}
```

2. **Frontend:**
- Open http://localhost:3000
- Search for "aspirin"
- Should see 3D molecule, properties, and functional groups!

---

## 🐛 TROUBLESHOOTING

**RDKit won't install:**
```bash
conda install -c conda-forge rdkit
```

**Port 8000 in use:**
```bash
# macOS/Linux
lsof -ti:8000 | xargs kill -9

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Frontend errors:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 🎉 SUCCESS!

If you see the molecule spinning in 3D, you're done! 🧪

Try these molecules:
- aspirin
- caffeine  
- dopamine
- benzene
- CCO (ethanol SMILES)

---

## 📧 NEED HELP?

1. Check `00-COMPLETE-SETUP-GUIDE.md`
2. Review `MASTER-ALL-CODE.md` for all code
3. Verify Python 3.10+ and Node.js 18+ are installed
4. Make sure both servers are running (ports 8000 & 3000)

**Happy molecule exploring! 🧬✨**
