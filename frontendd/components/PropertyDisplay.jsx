import { Weight, Droplet, Activity, Link, Atom, Hexagon, CheckCircle, AlertTriangle } from 'lucide-react';

const PropertyDisplay = ({ properties, lipinskiCompliant }) => {
  if (!properties) return null;

  return (
    <div className="space-y-6">
      <div className={`glass-card p-4 border-2 ${lipinskiCompliant ? 'border-green-500/50 bg-green-500/10' : 'border-yellow-500/50 bg-yellow-500/10'}`}>
        <div className="flex items-center gap-3">
          {lipinskiCompliant ? (
            <CheckCircle className="w-6 h-6 text-green-400" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
          )}
          <div>
            <h3 className="font-bold text-lg">
              {lipinskiCompliant ? 'Lipinski Rule Compliant ✓' : 'Lipinski Rule Violations'}
            </h3>
            <p className="text-sm text-white/70">
              {lipinskiCompliant ? 'Drug-likeness criteria satisfied' : `${properties.lipinski_violations} violation(s)`}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-cyan-300">Basic Properties</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="property-card bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Weight className="w-5 h-5 text-white/80" />
                <div>
                  <div className="text-sm text-white/60">Molecular Weight</div>
                  <div className="text-xl font-bold">{properties.molecular_weight} g/mol</div>
                </div>
              </div>
              {properties.molecular_weight <= 500 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Droplet className="w-5 h-5 text-white/80" />
                <div>
                  <div className="text-sm text-white/60">LogP</div>
                  <div className="text-xl font-bold">{properties.logp}</div>
                </div>
              </div>
              {Math.abs(properties.logp) <= 5 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">TPSA</div>
                <div className="text-xl font-bold">{properties.tpsa} Ų</div>
              </div>
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30">
            <div className="flex items-center gap-3">
              <Link className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">H-Bond Donors</div>
                <div className="text-xl font-bold">{properties.h_bond_donors}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-cyan-300">Structure</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="property-card bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">Rotatable Bonds</div>
                <div className="text-xl font-bold">{properties.rotatable_bonds}</div>
              </div>
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-500/30">
            <div className="flex items-center gap-3">
              <Hexagon className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">Aromatic Rings</div>
                <div className="text-xl font-bold">{properties.aromatic_rings}</div>
              </div>
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 border border-indigo-500/30">
            <div className="flex items-center gap-3">
              <Atom className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">Heavy Atoms</div>
                <div className="text-xl font-bold">{properties.heavy_atom_count}</div>
              </div>
            </div>
          </div>
          
          <div className="property-card bg-gradient-to-br from-violet-500/20 to-violet-600/20 border border-violet-500/30">
            <div className="flex items-center gap-3">
              <Atom className="w-5 h-5 text-white/80" />
              <div>
                <div className="text-sm text-white/60">Fraction Csp3</div>
                <div className="text-xl font-bold">{properties.fraction_csp3}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDisplay;
