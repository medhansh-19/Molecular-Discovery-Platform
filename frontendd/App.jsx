import { useState } from 'react';
import SearchBar from './components/SearchBar';
import MoleculeViewer3D from './components/MoleculeViewer3D';
import PropertyDisplay from './components/PropertyDisplay';
import FunctionalGroupDisplay from './components/FunctionalGroupDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import { moleculeAPI } from './services/api';
import { Atom, Info, FlaskConical, Code, Database } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [moleculeData, setMoleculeData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const handleSearch = async (query) => {
    setIsLoading(true);
    setError(null);
    setMoleculeData(null);

    try {
      const data = await moleculeAPI.analyzeMolecule(query);
      setMoleculeData(data);
    } catch (err) {
      setError(
        err.response?.data?.detail || 
        'Failed to analyze molecule. Please check your input and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: '3D Structure', icon: Atom },
    { id: 'properties', label: 'Properties', icon: Info },
    { id: 'groups', label: 'Functional Groups', icon: FlaskConical },
    { id: 'data', label: 'Raw Data', icon: Code },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <Atom className="w-16 h-16 text-cyan-400 animate-spin-slow" />
              <div className="absolute inset-0 blur-xl bg-cyan-400/30 animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Molecular Discovery Platform
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Explore, analyze, and visualize molecular structures in 3D. 
            Powered by RDKit and PubChem.
          </p>
        </div>

        <div className="mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {error && (
          <ErrorAlert message={error} onClose={() => setError(null)} />
        )}

        {isLoading && (
          <div className="glass-card p-12">
            <LoadingSpinner message="Analyzing molecule..." />
          </div>
        )}

        {moleculeData && !isLoading && (
          <div className="space-y-6">
            <div className="glass-card p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-white/50 mb-1">SMILES</div>
                  <div className="font-mono text-sm text-cyan-300 break-all">
                    {moleculeData.smiles}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-white/50 mb-1">Molecular Formula</div>
                  <div className="font-mono text-lg font-bold">
                    {moleculeData.molecular_formula}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-white/50 mb-1">Scaffold</div>
                  <div className="font-mono text-sm text-purple-300 break-all">
                    {moleculeData.scaffold || 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-2">
              <div className="flex gap-2 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'bg-cyan-500/30 text-cyan-300 border-2 border-cyan-500/50'
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-card p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Atom className="w-7 h-7 text-cyan-400" />
                    3D Molecular Structure
                  </h2>
                  
                  {moleculeData.structure_3d ? (
                    <MoleculeViewer3D sdfData={moleculeData.structure_3d} />
                  ) : (
                    <div className="text-center text-white/50 py-12">
                      3D structure not available
                    </div>
                  )}

                  {moleculeData.image_2d && (
                    <div className="mt-6">
                      <h3 className="text-xl font-bold mb-3">2D Structure</h3>
                      <div className="glass-card p-4 inline-block">
                        <img
                          src={moleculeData.image_2d}
                          alt="2D Structure"
                          className="max-w-md mx-auto"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'properties' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Info className="w-7 h-7 text-cyan-400" />
                    Molecular Properties
                  </h2>
                  <PropertyDisplay
                    properties={moleculeData.properties}
                    lipinskiCompliant={moleculeData.lipinski_compliant}
                  />
                </div>
              )}

              {activeTab === 'groups' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <FlaskConical className="w-7 h-7 text-cyan-400" />
                    Functional Groups Analysis
                  </h2>
                  <FunctionalGroupDisplay
                    functionalGroups={moleculeData.functional_groups}
                  />
                </div>
              )}

              {activeTab === 'data' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Code className="w-7 h-7 text-cyan-400" />
                    Raw Data (JSON)
                  </h2>
                  <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto text-sm text-green-300 font-mono border border-white/10">
                    {JSON.stringify(moleculeData, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {!moleculeData && !isLoading && !error && (
          <div className="glass-card p-12 text-center">
            <Database className="w-24 h-24 mx-auto mb-6 text-cyan-400/50 animate-pulse-slow" />
            <h2 className="text-3xl font-bold mb-4">Welcome to Molecular Discovery</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
              Start by searching for a molecule using its name or SMILES notation.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-12">
              <div className="glass-card p-6 hover:bg-white/10 transition-all">
                <Atom className="w-12 h-12 mx-auto mb-3 text-cyan-400" />
                <h3 className="font-bold text-lg mb-2">3D Visualization</h3>
                <p className="text-sm text-white/60">
                  Interactive 3D molecular structures
                </p>
              </div>
              
              <div className="glass-card p-6 hover:bg-white/10 transition-all">
                <Info className="w-12 h-12 mx-auto mb-3 text-blue-400" />
                <h3 className="font-bold text-lg mb-2">Property Analysis</h3>
                <p className="text-sm text-white/60">
                  Comprehensive chemical properties
                </p>
              </div>
              
              <div className="glass-card p-6 hover:bg-white/10 transition-all">
                <FlaskConical className="w-12 h-12 mx-auto mb-3 text-purple-400" />
                <h3 className="font-bold text-lg mb-2">Functional Groups</h3>
                <p className="text-sm text-white/60">
                  Automatic detection and classification
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 text-center text-white/40 text-sm">
          <p>
            Powered by <span className="text-cyan-400 font-semibold">RDKit</span> • 
            Data from <span className="text-blue-400 font-semibold">PubChem</span> • 
            Built with <span className="text-purple-400 font-semibold">React</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
