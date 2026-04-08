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
