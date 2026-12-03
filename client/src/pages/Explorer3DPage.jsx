import { useState, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { Box, Eye, Layers } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

function HumanBodyScene({ onSelectOrgan }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={8} />

      {/* Stylized Anatomical Torso & Head */}
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.55, 0.45, 1.8, 24]} />
        <meshStandardMaterial color="#94a3b8" transparent opacity={0.3} />
      </mesh>

      {/* Clickable Eye Organ */}
      <mesh
        position={[0.14, 1.6, 0.32]}
        onClick={() => onSelectOrgan('/body-systems/ophthalmic-system')}
      >
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.35} />
        <Html distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] whitespace-nowrap pointer-events-none">
            Eye (Ophthalmic)
          </div>
        </Html>
      </mesh>

      {/* Clickable Digestive / Appendix */}
      <mesh
        position={[-0.2, -0.25, 0.25]}
        onClick={() => onSelectOrgan('/body-systems/digestive-system')}
      >
        <capsuleGeometry args={[0.1, 0.28, 8, 16]} />
        <meshStandardMaterial color="#14b8a6" emissive="#0d9488" emissiveIntensity={0.35} />
        <Html distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] whitespace-nowrap pointer-events-none">
            Digestive / Appendix
          </div>
        </Html>
      </mesh>
    </>
  );
}

function EyeModelScene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={1} />
      <OrbitControls enablePan={false} minDistance={2.5} maxDistance={6} />

      {/* Sclera / Globe */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#f8fafc" transparent opacity={0.5} />
        <Html position={[0, 1.15, 0]} distanceFactor={5}>
          <div className="px-2 py-0.5 rounded bg-slate-900/85 text-white text-[10px] whitespace-nowrap">
            Sclera
          </div>
        </Html>
      </mesh>

      {/* Cornea */}
      <mesh position={[0, 0, 0.85]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} />
        <Html position={[0, 0.45, 0.2]} distanceFactor={5}>
          <div className="px-2 py-0.5 rounded bg-sky-700 text-white text-[10px] whitespace-nowrap">
            Cornea (Incision Site)
          </div>
        </Html>
      </mesh>

      {/* Crystalline Lens (Cataract Target) */}
      <mesh position={[0, 0, 0.35]} scale={[1, 1, 0.55]}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#fbbf24" />
        <Html position={[0.45, -0.2, 0]} distanceFactor={5}>
          <div className="px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] whitespace-nowrap">
            Crystalline Lens (IOL Target)
          </div>
        </Html>
      </mesh>
    </>
  );
}

export default function Explorer3DPage() {
  const [view, setView] = useState('body'); // 'body' | 'eye'
  const [fallback2D, setFallback2D] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: '3D Anatomy Explorer' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">3D Anatomy &amp; Eye Explorer</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Rotate, zoom, and click anatomical structures to open their study pages.
          </p>
        </div>
        <button
          onClick={() => setFallback2D(!fallback2D)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium self-start"
        >
          {fallback2D ? 'Switch to 3D View' : 'Low-End / 2D Fallback'}
        </button>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setView('body')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
            view === 'body'
              ? 'bg-medical-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <Box className="w-4 h-4" />
          Human Body Model
        </button>
        <button
          onClick={() => setView('eye')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
            view === 'eye'
              ? 'bg-medical-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <Eye className="w-4 h-4" />
          3D Eye (Cataract Model)
        </button>
      </div>

      {fallback2D ? (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
          <Layers className="w-12 h-12 mx-auto text-medical-600" />
          <h2 className="text-lg font-semibold">2D Anatomy Fallback Mode</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Select a system directly:
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => navigate('/body-systems/ophthalmic-system')}
              className="px-4 py-2 rounded-xl bg-medical-600 text-white text-sm"
            >
              Ophthalmic (Eye) System
            </button>
            <button
              onClick={() => navigate('/body-systems/digestive-system')}
              className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm"
            >
              Digestive System
            </button>
          </div>
        </div>
      ) : (
        <div className="h-[460px] rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden">
          <Canvas camera={{ position: [0, 0.8, 4.5], fov: 45 }}>
            <Suspense fallback={null}>
              {view === 'body' ? (
                <HumanBodyScene onSelectOrgan={(path) => navigate(path)} />
              ) : (
                <EyeModelScene />
              )}
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
