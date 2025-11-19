import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { AddProductModal } from './components/AddProductModal';
import { Product, UserProfile, UserPlan } from './types';
import { simulatePriceSearch } from './services/priceSimulator';
import { PlusCircle, AlertTriangle, Lock } from 'lucide-react';

const STORAGE_KEY_PRODUCTS = 'aph_products';
const STORAGE_KEY_USER = 'aph_user';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<UserProfile>({
    id: 'user_guest',
    name: 'Usuario Invitado',
    plan: UserPlan.FREE,
    searchCount: 0,
    maxFreeSearches: 3
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchingIds, setSearchingIds] = useState<Set<string>>(new Set());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load Data
  useEffect(() => {
    const savedProducts = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    const savedUser = localStorage.getItem(STORAGE_KEY_USER);

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Save Data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  }, [products, user]);

  const handleAddProduct = (name: string, url: string) => {
    const newProduct: Product = {
      id: crypto.randomUUID(),
      name,
      originalUrl: url,
      addedAt: Date.now(),
    };
    setProducts([newProduct, ...products]);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleSearch = async (product: Product) => {
    if (user.plan === UserPlan.FREE && user.searchCount >= user.maxFreeSearches) {
      setErrorMsg("Has alcanzado el límite de tu plan gratuito.");
      return;
    }

    setSearchingIds(prev => new Set(prev).add(product.id));
    setErrorMsg(null);

    try {
      // Simulate search with Gemini Analysis included
      const { options, analysis } = await simulatePriceSearch(product.name, product.originalUrl, user);
      
      // Update user count
      setUser(prev => ({ ...prev, searchCount: prev.searchCount + 1 }));

      // Update product
      setProducts(prev => prev.map(p => {
        if (p.id === product.id) {
          return {
            ...p,
            lastSearchAt: Date.now(),
            lastResults: options,
            bestDealUrl: options.find(o => o.isBestValue)?.url,
            aiAnalysis: analysis
          };
        }
        return p;
      }));

    } catch (error: any) {
      setErrorMsg(error.message || "Error al buscar precios.");
    } finally {
      setSearchingIds(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }
  };

  // Debug reset for presentation
  const resetDemo = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header user={user} onReset={resetDemo} />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Hero / Stats Section */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Mis Productos Guardados</h2>
            <p className="text-gray-500 mt-1">Gestiona tus recompras y encuentra el mejor precio por unidad.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-amazon-light hover:bg-slate-700 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Añadir Producto</span>
          </button>
        </div>

        {/* Limit Alert */}
        {errorMsg && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded shadow-sm flex justify-between items-center animate-bounce-in">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              <p className="font-medium">{errorMsg}</p>
            </div>
            <button 
              className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              onClick={() => setErrorMsg(null)}
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Upgrade Teaser (Monetization Placeholder) */}
        {user.plan === UserPlan.FREE && user.searchCount >= 2 && (
          <div className="mb-8 bg-gradient-to-r from-amazon-dark to-slate-800 rounded-xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                  <Lock className="w-8 h-8 text-amazon-accent" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-amazon-accent">Desbloquea Búsquedas Ilimitadas</h3>
                   <p className="text-gray-300 text-sm mt-1">Pásate a Premium para comparar precios en Allegro, Wallapop y más sin publicidad.</p>
                </div>
             </div>
             <button className="whitespace-nowrap bg-amazon-accent hover:bg-yellow-400 text-amazon-dark font-bold px-6 py-3 rounded-lg transition-colors shadow-lg">
                Ver Planes Premium
             </button>
          </div>
        )}

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onDelete={handleDeleteProduct}
                onSearch={handleSearch}
                isSearching={searchingIds.has(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-300">
             <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <PlusCircle className="w-10 h-10 text-gray-400" />
             </div>
             <h3 className="text-xl font-medium text-gray-700">No tienes productos guardados</h3>
             <p className="text-gray-500 mt-2 mb-6 max-w-md mx-auto">
               Guarda el enlace de algo que ya compraste en Amazon. Cuando quieras reponerlo, te diremos si hay un pack más barato.
             </p>
             <button 
                onClick={() => setIsModalOpen(true)}
                className="text-amazon-light font-bold hover:underline"
             >
               Empezar ahora
             </button>
          </div>
        )}
      </main>

      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddProduct} 
      />

      {/* Footer */}
      <footer className="bg-white border-t py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Amazon Price Hunter. Todos los precios son simulados para la versión Beta.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;