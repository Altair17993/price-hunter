import React from 'react';
import { ExternalLink, Search, Trash2, Copy, Package, Truck, Star } from 'lucide-react';
import { Product, ProductOption } from '../types';

interface ProductCardProps {
  product: Product;
  onDelete: (id: string) => void;
  onSearch: (product: Product) => void;
  isSearching: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete, onSearch, isSearching }) => {
  
  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    alert("Enlace de afiliado copiado al portapapeles");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-2 h-14">
            {product.name}
          </h3>
          <button 
            onClick={() => onDelete(product.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            title="Eliminar producto"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs text-gray-500 mb-4 flex items-center gap-1">
          <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600">
            Guardado el {new Date(product.addedAt).toLocaleDateString()}
          </span>
        </div>

        {/* Results Area */}
        {product.lastResults && product.lastResults.length > 0 ? (
          <div className="space-y-3">
             {/* AI Insight */}
             {product.aiAnalysis && (
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex gap-2 items-start">
                <Star className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800 italic">"{product.aiAnalysis}"</p>
              </div>
            )}

            {product.lastResults.map((opt) => (
              <div 
                key={opt.id} 
                className={`relative p-3 rounded-lg border ${
                  opt.isBestValue 
                    ? 'bg-green-50 border-green-400 ring-1 ring-green-400' 
                    : 'bg-gray-50 border-gray-100 opacity-80'
                }`}
              >
                {opt.isBestValue && (
                  <span className="absolute -top-2.5 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wide">
                    Mejor Opción
                  </span>
                )}
                
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-gray-700 text-sm">{opt.seller}</span>
                  <div className="flex items-center gap-1">
                     {opt.isPrime && <span className="text-[10px] font-bold text-[#00A8E1]">prime</span>}
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-gray-900">{opt.price.toFixed(2)}€</span>
                      {opt.quantity > 1 && (
                         <span className="text-xs text-gray-500 flex items-center gap-1 bg-gray-200 px-1.5 rounded">
                           <Package className="w-3 h-3" /> x{opt.quantity}
                         </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {opt.unitPrice.toFixed(2)}€ / unidad
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleCopyLink(opt.url)}
                      className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 text-gray-600 transition-colors"
                      title="Copiar Link"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <a 
                      href={opt.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-amazon-cta hover:bg-yellow-500 text-white rounded shadow-sm transition-colors flex items-center gap-1"
                      title="Ver en Amazon"
                    >
                      <span className="text-xs font-bold">Ver</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                
                <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-500">
                  <Truck className="w-3 h-3" />
                  <span>Llega: {opt.deliveryDate}</span>
                </div>
              </div>
            ))}
            <div className="text-center pt-2">
               <button 
                  onClick={() => onSearch(product)}
                  disabled={isSearching}
                  className="text-xs text-amazon-light hover:underline"
               >
                 Actualizar precios
               </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => onSearch(product)}
            disabled={isSearching}
            className="w-full py-3 bg-white border-2 border-amazon-light border-dashed rounded-lg text-amazon-light font-medium hover:bg-gray-50 hover:border-solid transition-all flex items-center justify-center gap-2 group"
          >
            {isSearching ? (
              <span className="animate-spin w-4 h-4 border-2 border-gray-400 border-t-amazon-light rounded-full"></span>
            ) : (
              <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
            )}
            {isSearching ? "Buscando..." : "Buscar Ofertas Ahora"}
          </button>
        )}
      </div>
    </div>
  );
};