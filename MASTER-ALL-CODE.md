# 🧬 MOLECULAR DISCOVERY PLATFORM - ALL CODE IN ONE FILE

## ⚡ QUICK COPY-PASTE GUIDE

Copy each section below and create the files manually if downloads fail.

---

## 📁 FOLDER STRUCTURE

```
molecular-discovery-app/
├── backend/
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── SearchBar.jsx
    │   │   ├── MoleculeViewer3D.jsx
    │   │   ├── PropertyDisplay.jsx
    │   │   ├── FunctionalGroupDisplay.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   └── ErrorAlert.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── .env.example
```

---

## 🚀 SETUP COMMANDS

```bash
# Create folders
mkdir -p molecular-discovery-app/backend
mkdir -p molecular-discovery-app/frontend/src/components
mkdir -p molecular-discovery-app/frontend/src/services

# Backend setup
cd molecular-discovery-app/backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend setup
cd ../frontend
npm install
cp .env.example .env

# Run backend (Terminal 1)
cd backend
source venv/bin/activate
python main.py

# Run frontend (Terminal 2)
cd frontend
npm run dev
```

---

## 📄 FILE CONTENTS - COPY EACH ONE

### ✅ File: frontend/src/services/api.js
```javascript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const moleculeAPI = {
  searchMolecule: async (query) => {
    const response = await api.post('/search', { query });
    return response.data;
  },

  analyzeMolecule: async (query) => {
    const response = await api.post('/analyze', { query });
    return response.data;
  },

  modifyMolecule: async (smiles, oldGroup, newGroup) => {
    const response = await api.post('/modify', {
      smiles,
      old_group: oldGroup,
      new_group: newGroup,
    });
    return response.data;
  },

  findSimilar: async (smiles, threshold = 0.7) => {
    const response = await api.post('/similarity', {
      smiles,
      threshold,
    });
    return response.data;
  },

  generateAnalogs: async (smiles) => {
    const response = await api.post('/analogs', { query: smiles });
    return response.data;
  },

  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
```

### ✅ File: frontend/src/components/SearchBar.jsx
```javascript
import { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    { name: 'Aspirin', smiles: 'CC(=O)Oc1ccccc1C(=O)O', category: 'Drug' },
    { name: 'Caffeine', smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', category: 'Drug' },
    { name: 'Dopamine', smiles: 'NCCc1ccc(O)c(O)c1', category: 'Neurotransmitter' },
    { name: 'Glucose', smiles: 'C([C@@H]1[C@H]([C@@H]([C@H](C(O1)O)O)O)O)O', category: 'Sugar' },
    { name: 'Benzene', smiles: 'c1ccccc1', category: 'Aromatic' },
    { name: 'Ethanol', smiles: 'CCO', category: 'Alcohol' },
    { name: 'Paracetamol', smiles: 'CC(=O)Nc1ccc(O)cc1', category: 'Drug' },
    { name: 'Ibuprofen', smiles: 'CC(C)Cc1ccc(cc1)C(C)C(=O)O', category: 'Drug' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (smiles) => {
    setQuery(smiles);
    onSearch(smiles);
    setShowSuggestions(false);
  };

  const filteredSuggestions = suggestions.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.smiles.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="glass-card p-2 flex items-center gap-3 glow">
          <Search className="w-6 h-6 text-cyan-400 ml-2" />
          
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search by molecule name or SMILES notation..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/50 text-lg py-3"
            disabled={isLoading}
          />
          
          {isLoading ? (
            <Loader2 className="w-6 h-6 text-cyan-400 animate-spin mr-2" />
          ) : (
            <button
              type="submit"
              className="glass-button py-2 px-6 mr-1"
              disabled={isLoading || !query.trim()}
            >
              Analyze
            </button>
          )}
        </div>
      </form>

      {showSuggestions && query && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card p-2 z-50 max-h-96 overflow-y-auto">
          <div className="text-xs text-white/50 px-3 py-2 font-semibold">
            SUGGESTIONS
          </div>
          {filteredSuggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(suggestion.smiles)}
              className="w-full text-left px-3 py-3 hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center justify-between group"
            >
              <div>
                <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {suggestion.name}
                </div>
                <div className="text-sm text-white/50 font-mono">
                  {suggestion.smiles}
                </div>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {suggestion.category}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 text-center text-white/60 text-sm flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4" />
        <span>
          Try examples: "aspirin", "caffeine", or enter SMILES notation
        </span>
      </div>
    </div>
  );
};

export default SearchBar;
```

### ✅ File: frontend/src/components/MoleculeViewer3D.jsx
```javascript
import { useEffect, useRef } from 'react';

const MoleculeViewer3D = ({ sdfData, backgroundColor = '#0a192f' }) => {
  const viewerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !sdfData) return;

    const script = document.createElement('script');
    script.src = 'https://3Dmol.csb.pitt.edu/build/3Dmol-min.js';
    script.async = true;
    
    script.onload = () => {
      if (window.$3Dmol) {
        const config = { backgroundColor: backgroundColor };
        viewerRef.current = window.$3Dmol.createViewer(containerRef.current, config);
        viewerRef.current.addModel(sdfData, 'sdf');
        viewerRef.current.setStyle({}, {
          stick: { radius: 0.15, colorscheme: 'Jmol' },
          sphere: { scale: 0.3, colorscheme: 'Jmol' }
        });
        viewerRef.current.zoomTo();
        viewerRef.current.render();
        viewerRef.current.rotate(30, {x: 1, y: 1, z: 0});
        viewerRef.current.render();
      }
    };
    
    document.body.appendChild(script);
    
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [sdfData, backgroundColor]);

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <div
        ref={containerRef}
        className="w-full h-full molecule-viewer"
        style={{ position: 'relative', width: '100%', height: '100%', minHeight: '400px' }}
      />
      <div className="absolute bottom-4 right-4 glass-card px-3 py-2 text-xs text-white/70">
        🖱️ Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
};

export default MoleculeViewer3D;
```

### ✅ File: frontend/src/components/LoadingSpinner.jsx
```javascript
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div className="relative">
        <Loader2 className="w-16 h-16 text-cyan-400 animate-spin" />
        <div className="absolute inset-0 blur-xl bg-cyan-400/30 animate-pulse"></div>
      </div>
      <p className="text-white/70 text-lg animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
```

### ✅ File: frontend/src/components/ErrorAlert.jsx
```javascript
import { AlertCircle, XCircle } from 'lucide-react';

const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="glass-card p-4 border-2 border-red-500/50 bg-red-500/10 mb-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-bold text-lg text-red-300 mb-1">Error</h3>
          <p className="text-white/80">{message}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <XCircle className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
```

---

## 🎯 DOWNLOAD FILES INDIVIDUALLY

Look for files starting with:
- `BACKEND-` = Goes in backend/ folder
- `FRONTEND-` = Goes in frontend/ folder
- `FRONTEND-SRC-` = Goes in frontend/src/ folder
- `FRONTEND-COMPONENT-` = Goes in frontend/src/components/ folder

Remove the prefix when placing the file!

Example:
- Download `BACKEND-main.py` → Save as `backend/main.py`
- Download `FRONTEND-COMPONENT-SearchBar.jsx` → Save as `frontend/src/components/SearchBar.jsx`

---

## ✅ VERIFICATION

After setup, test:
```bash
# Backend health check
curl http://localhost:8000/health

# Should return: {"status":"healthy"}
```

Open browser: http://localhost:3000
Search: "aspirin"

Success! 🎉
