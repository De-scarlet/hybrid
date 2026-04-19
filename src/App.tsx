import { useState } from 'react';
import { ShoppingBag, X, ChevronRight, Sparkles } from 'lucide-react';
import { dishes, type Dish } from './data/dishes';

function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const openAR = (dish: Dish) => {
    const mv = document.getElementById('native-ar-viewer') as any;
    if (mv && typeof mv.activateAR === 'function') {
      mv.activateAR();
    } else {
      setSelectedDish(dish);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeAR = () => {
    setSelectedDish(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-gold-500/30">
      <div className="bg-noise"></div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center justify-between">
          <h1 className="text-2xl font-serif tracking-[0.2em] font-medium text-white">LUMINA</h1>
          <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
            <ShoppingBag className="w-5 h-5 text-zinc-300" strokeWidth={1.5} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-gold-500 rounded-full border-2 border-zinc-950"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-12 pb-32">
        <div className="mb-12">
          <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Signature Menu
          </p>
          <h2 className="text-4xl font-serif font-light text-white leading-tight">
            An immersive culinary <br />
            <span className="italic text-zinc-400">experience</span>
          </h2>
        </div>

        <div className="space-y-16">
          {dishes.map((dish) => (
            <div key={dish.id} className="group relative">
              <div className="aspect-[4/5] sm:aspect-video w-full rounded-2xl overflow-hidden bg-zinc-900 mb-6">
                <img 
                  src={dish.imageUrl} 
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {dish.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium tracking-wider uppercase border border-white/10 rounded-full text-zinc-400">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-serif text-white">{dish.name}</h3>
                  <span className="text-xl font-light text-gold-400">${dish.price.toFixed(2)}</span>
                </div>
                
                <p className="text-zinc-400 leading-relaxed font-light text-sm sm:text-base">
                  {dish.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="flex-1 bg-white text-zinc-950 px-6 py-4 rounded-full font-medium tracking-wide hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => openAR(dish)}
                    className="flex-1 bg-gradient-to-r from-gold-600 to-gold-400 text-white px-6 py-4 rounded-full font-medium tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  >
                    View in AR <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* AR Modal Overlay */}
      {selectedDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="absolute top-0 left-0 w-full h-20 flex items-center justify-between px-6 z-10 bg-gradient-to-b from-zinc-950 to-transparent">
            <h3 className="font-serif text-lg text-white truncate max-w-[200px] sm:max-w-md">{selectedDish.name}</h3>
            <button 
              onClick={closeAR}
              className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Close AR view"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
          
          <div className="w-full h-full relative">
            <iframe 
              src={selectedDish.arEmbedUrl}
              className="w-full h-full border-0"
              allow="camera; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; autoplay; fullscreen;"
              title={`AR View of ${selectedDish.name}`}
            />
          </div>
        </div>
      )}

      {/* Hidden Native AR Launcher */}
      <model-viewer
        id="native-ar-viewer"
        src="/Avocado.glb"
        ar
        ar-modes="webxr scene-viewer quick-look"
        loading="eager"
        scale="10 10 10"
        style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
      ></model-viewer>
    </div>
  );
}

export default App;
