import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Html, Bounds } from '@react-three/drei';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { useSelection } from '../../context/SelectionContext';

const STL_FILES = Array.from({ length: 55 }, (_, i) => `C${String(i + 1).padStart(3, '0')}.stl`);

const colorFromId = (id: string) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0;
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 55%)`;
};

const normalizeId = (rawId: string) => {
  const match = rawId.match(/C(\d+)/i);
  if (!match) return rawId;
  const num = parseInt(match[1], 10);
  if (Number.isNaN(num)) return rawId;
  return `C${num.toString().padStart(2, '0')}`;
};

type PartData = {
  file: string;
  rawId: string;
  id: string;
  geometry: THREE.BufferGeometry;
  color: string;
  center: THREE.Vector3;
  size: THREE.Vector3;
};

const StlMesh: React.FC<{ part: PartData; controlsRef: React.RefObject<any> }> = ({ part, controlsRef }) => {
  const { selectedComponentId, setSelectedComponentId } = useSelection();
  const [hovered, setHovered] = useState(false);

  const isSelected = selectedComponentId === part.id || selectedComponentId === part.rawId;
  const baseColor = part.color;
  const materialColor = isSelected ? '#f97316' : hovered ? '#a5f3fc' : baseColor;
  const emissiveColor = isSelected ? '#fcd34d' : hovered ? '#22d3ee' : '#0f172a';
  const labelPosition = useMemo(
    () => part.center.clone().add(new THREE.Vector3(0, part.size.y * 0.55 + 0.05, 0)),
    [part.center, part.size]
  );

  const handleSelect = () => {
    setSelectedComponentId(part.id);
    if (controlsRef.current?.target) {
      controlsRef.current.target.copy(part.center);
      controlsRef.current.update?.();
    }
  };

  return (
    <group>
      <mesh
        geometry={part.geometry}
        onClick={(e) => {
          e.stopPropagation();
          handleSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        scale={isSelected ? 1.015 : 1}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={materialColor}
          metalness={0.8}
          roughness={0.35}
          emissive={emissiveColor}
          emissiveIntensity={isSelected ? 0.8 : hovered ? 0.45 : 0.2}
        />
      </mesh>

      {(isSelected || hovered) && (
        <Html position={labelPosition} center distanceFactor={12}>
          <div className="bg-slate-900/85 text-white text-xs px-2 py-1 rounded border border-cyan-500/40 shadow-lg whitespace-nowrap">
            {part.rawId} <span className="text-cyan-200">({part.id})</span>
          </div>
        </Html>
      )}
    </group>
  );
};

const StlAssembly: React.FC<{ controlsRef: React.RefObject<any>; autoSpin: boolean }> = ({ controlsRef, autoSpin }) => {
  const geometries = useLoader(STLLoader, STL_FILES.map((file) => `/gearbox/${file}`)) as THREE.BufferGeometry[];

  const parts: PartData[] = useMemo(
    () =>
      STL_FILES.map((file, idx) => {
        const geometry = geometries[idx];
        geometry.computeVertexNormals();
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();

        const bbox = geometry.boundingBox ?? new THREE.Box3(new THREE.Vector3(-1, -1, -1), new THREE.Vector3(1, 1, 1));
        const center = bbox.getCenter(new THREE.Vector3());
        const size = bbox.getSize(new THREE.Vector3());
        const rawId = file.replace('.stl', '');
        const id = normalizeId(rawId);

        return {
          file,
          rawId,
          id,
          geometry,
          color: colorFromId(rawId),
          center,
          size,
        };
      }),
    [geometries]
  );

  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current && autoSpin) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {parts.map((part) => (
        <StlMesh key={part.file} part={part} controlsRef={controlsRef} />
      ))}
    </group>
  );
};

const GearboxScene: React.FC<{ controlsRef: React.RefObject<any>; autoSpin: boolean }> = ({ controlsRef, autoSpin }) => {
  return (
    <Bounds fit clip observe margin={1.15}>
      <Suspense
        fallback={
          <Html center>
            <div className="bg-slate-900/90 text-white text-xs px-3 py-2 rounded border border-white/10 shadow">
              Loading gearbox STLs…
            </div>
          </Html>
        }
      >
        <StlAssembly controlsRef={controlsRef} autoSpin={autoSpin} />
      </Suspense>
    </Bounds>
  );
};

const Gearbox3DViewer: React.FC = () => {
  const controlsRef = useRef<any>(null);
  const [autoSpin, setAutoSpin] = useState(true);

  return (
    <div className="w-full h-full relative bg-slate-900">
      <div className="absolute top-4 left-4 z-10 bg-white/10 backdrop-blur-sm p-3 rounded text-white text-xs space-y-2 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-cyan-200/80">Imported Assembly</p>
            <p className="font-semibold">{STL_FILES.length} STL parts</p>
          </div>
          <button
            className={`px-3 py-1 rounded text-xs font-semibold transition ${autoSpin ? 'bg-emerald-400 text-slate-900' : 'bg-slate-800 text-white border border-white/20'}`}
            onClick={() => setAutoSpin((v) => !v)}
          >
            {autoSpin ? 'Auto-spin' : 'Static'}
          </button>
        </div>

        <div className="text-[10px] text-cyan-100/80 space-y-1">
          <p>Click a part to select (IDs normalized to C01… for the inspector).</p>
          <p>Drag to orbit & zoom • Right-click to pan.</p>
          <button
            className="w-full bg-white/15 hover:bg-white/25 px-2 py-1 rounded"
            onClick={() => controlsRef.current?.reset()}
          >
            Reset View
          </button>
        </div>
      </div>
      
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[8, 8, 8]} fov={50} />
        <ambientLight intensity={0.4} />
        <spotLight position={[12, 15, 10]} angle={0.25} penumbra={1} intensity={1.4} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.35} />
        
        <GearboxScene controlsRef={controlsRef} autoSpin={autoSpin} />
        
        <Environment preset="warehouse" />
        <ContactShadows position={[0, -2.5, 0]} opacity={0.35} scale={30} blur={2.5} far={6} />
        <OrbitControls ref={controlsRef} makeDefault minPolarAngle={0} maxPolarAngle={Math.PI} />
      </Canvas>
    </div>
  );
};

export default Gearbox3DViewer;
