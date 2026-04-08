# 🧬 MOLECULAR DISCOVERY PLATFORM - COMPLETE SETUP GUIDE

## 📦 FOLDER STRUCTURE TO CREATE

```
molecular-discovery-app/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── MoleculeViewer3D.jsx
│   │   │   ├── PropertyDisplay.jsx
│   │   │   ├── FunctionalGroupDisplay.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorAlert.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── .env.example
└── README.md
```

## 🚀 QUICK START

### Step 1: Create Folders
```bash
mkdir -p molecular-discovery-app/backend
mkdir -p molecular-discovery-app/frontend/src/components
mkdir -p molecular-discovery-app/frontend/src/services
```

### Step 2: Download All Files
Download each file from Claude and place them in the correct folders as shown in the structure above.

### Step 3: Setup Backend
```bash
cd molecular-discovery-app/backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Step 4: Setup Frontend
```bash
cd molecular-discovery-app/frontend
npm install
cp .env.example .env
```

### Step 5: Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python main.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Open browser:** http://localhost:3000

---

## 📝 ALL FILE CONTENTS BELOW

You can copy-paste these if downloads fail. Create each file manually in the correct location.

---

### FILE: backend/main.py
```python
[See BACKEND-main.py file - 300+ lines]
```

---

### FILE: backend/requirements.txt
```
fastapi==0.109.0
uvicorn[standard]==0.27.0
pydantic==2.5.3
requests==2.31.0
rdkit==2023.9.4
pillow==10.2.0
python-multipart==0.0.6
```

---

### FILE: frontend/package.json
```json
{
  "name": "molecular-discovery-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.5",
    "lucide-react": "^0.309.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.48",
    "@types/react-dom": "^18.2.18",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.33",
    "tailwindcss": "^3.4.1",
    "vite": "^5.0.11"
  }
}
```

---

### FILE: frontend/vite.config.js
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

---

### FILE: frontend/tailwind.config.js
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
```

---

### FILE: frontend/postcss.config.js
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

### FILE: frontend/index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Molecular Discovery Platform</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

### FILE: frontend/.env.example
```
VITE_API_URL=http://localhost:8000
```

---

### FILE: frontend/src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white min-h-screen;
  }
}

@layer components {
  .glass-card {
    @apply bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl;
  }
  
  .glass-button {
    @apply bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg px-6 py-3 font-semibold transition-all duration-300 border border-white/30 hover:scale-105 active:scale-95;
  }
  
  .property-card {
    @apply glass-card p-4 hover:bg-white/15 transition-all duration-300 cursor-default;
  }
  
  .molecule-viewer {
    @apply rounded-xl overflow-hidden border-2 border-cyan-500/30 shadow-lg shadow-cyan-500/20;
  }
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.glow {
  box-shadow: 0 0 20px rgba(14, 165, 233, 0.5);
}
```

---

### FILE: frontend/src/main.jsx
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

## ⚠️ IMPORTANT NOTES

1. **File Placement**: Make sure each file goes in the correct folder
2. **Backend Files**: All go in `backend/` folder
3. **Frontend Files**: 
   - Config files (package.json, vite.config.js, etc.) go in `frontend/`
   - React components go in `frontend/src/components/`
   - Other source files go in `frontend/src/`

4. **Download Individual Files**: Download each file marked with `BACKEND-` or `FRONTEND-` prefix

5. **Rename Files**: Remove the prefix when placing in folders:
   - `BACKEND-main.py` → `backend/main.py`
   - `FRONTEND-package.json` → `frontend/package.json`

---

## 🧪 TEST YOUR SETUP

After setup, test with:
```bash
# Test backend
curl http://localhost:8000/health

# Should return: {"status":"healthy","rdkit_version":"..."}
```

Search for "aspirin" in the browser to test the full application!

---

## 📧 TROUBLESHOOTING

**Backend won't start:**
- Check Python version: `python --version` (need 3.10+)
- Install RDKit: `conda install -c conda-forge rdkit`

**Frontend won't start:**
- Delete node_modules: `rm -rf node_modules`
- Reinstall: `npm install`

**Port issues:**
- Backend uses port 8000
- Frontend uses port 3000
- Make sure both are available

---

**All component code files are available as separate downloads below! 📥**
