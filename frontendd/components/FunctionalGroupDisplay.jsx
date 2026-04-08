import { Atom } from 'lucide-react';

const FunctionalGroupDisplay = ({ functionalGroups }) => {
  if (!functionalGroups || functionalGroups.length === 0) {
    return (
      <div className="glass-card p-6 text-center text-white/50">
        <Atom className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>No functional groups detected</p>
      </div>
    );
  }

  const groupColors = {
    alcohol: 'bg-blue-500/20 border-blue-400/40 text-blue-300',
    aldehyde: 'bg-green-500/20 border-green-400/40 text-green-300',
    ketone: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300',
    carboxylic_acid: 'bg-red-500/20 border-red-400/40 text-red-300',
    ester: 'bg-pink-500/20 border-pink-400/40 text-pink-300',
    amine: 'bg-purple-500/20 border-purple-400/40 text-purple-300',
    amide: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-300',
    ether: 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300',
    nitro: 'bg-orange-500/20 border-orange-400/40 text-orange-300',
    nitrile: 'bg-yellow-500/20 border-yellow-400/40 text-yellow-300',
    halide: 'bg-teal-500/20 border-teal-400/40 text-teal-300',
    thiol: 'bg-amber-500/20 border-amber-400/40 text-amber-300',
    sulfide: 'bg-lime-500/20 border-lime-400/40 text-lime-300',
    phenol: 'bg-rose-500/20 border-rose-400/40 text-rose-300',
    aromatic: 'bg-violet-500/20 border-violet-400/40 text-violet-300',
    alkene: 'bg-fuchsia-500/20 border-fuchsia-400/40 text-fuchsia-300',
    alkyne: 'bg-sky-500/20 border-sky-400/40 text-sky-300',
  };

  const getGroupName = (name) => {
    return name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Atom className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-bold">Functional Groups Detected</h3>
        <span className="text-white/50 text-sm">({functionalGroups.length} types)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {functionalGroups.map((group, idx) => (
          <div
            key={idx}
            className={`glass-card p-4 border ${groupColors[group.name] || 'bg-gray-500/20 border-gray-400/40 text-gray-300'} hover:scale-105 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-lg">{getGroupName(group.name)}</div>
                <div className="text-sm opacity-75">Count: {group.count}</div>
              </div>
              <div className="text-3xl font-bold opacity-50">{group.count}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-4 mt-6">
        <div className="text-sm text-white/60 space-y-2">
          <p className="font-semibold text-white/80 mb-2">💡 What are functional groups?</p>
          <p>
            Functional groups are specific groups of atoms within molecules that are responsible 
            for the characteristic chemical reactions of those molecules.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FunctionalGroupDisplay;
