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
