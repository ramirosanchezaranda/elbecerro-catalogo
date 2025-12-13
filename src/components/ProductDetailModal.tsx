import { useState } from 'react';
import { Button } from './Button';
import { Badge } from './Badge';
import { X, Plus, Minus, CheckIcon } from '../icons';
import { Product, UseCartReturn } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  cart: UseCartReturn;
  onProductAdded?: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose, cart, onProductAdded }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    cart.addToCart(product, quantity);
    setShowSuccess(true);
    onProductAdded?.();
    
    setTimeout(() => {
      setShowSuccess(false);
      setQuantity(1);
      onClose();
    }, 1500);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-neutral-700 hover:text-neutral-900 p-2 rounded-full shadow-lg transition-all z-10"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[400px] object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setShowImageModal(true)}
              />
              {product.category && (
                <Badge variant="primary" className="absolute top-4 left-4">
                  {product.category}
                </Badge>
              )}
            </div>

            {/* Content Section */}
            <div className="flex flex-col">
              <h2 className="text-4xl font-display text-neutral-900 mb-4">
                {product.name}
              </h2>

              <p className="text-3xl font-display text-accent mb-6">
                ${product.price.toLocaleString('es-AR')}/kg
              </p>

              <p className="text-neutral-600 text-lg mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Product Details */}
              {(product.weight || product.origin) && (
                <div className="bg-neutral-50 rounded-xl p-6 mb-6 space-y-3">
                  {product.weight && (
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-neutral-700">Peso promedio:</span>
                      <span className="text-neutral-600">{product.weight}</span>
                    </div>
                  )}
                  {product.origin && (
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-neutral-700">Origen:</span>
                      <span className="text-neutral-600">{product.origin}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-display text-xl text-neutral-900 mb-3">
                    Características
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-neutral-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block font-semibold text-neutral-700 mb-3">
                  Cantidad (kg)
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={decreaseQuantity}
                    className="w-12 h-12 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="w-5 h-5 text-neutral-700" />
                  </button>
                  <span className="text-2xl font-display text-neutral-900 w-16 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={increaseQuantity}
                    className="w-12 h-12 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="w-5 h-5 text-neutral-700" />
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="bg-neutral-50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-neutral-700">Total:</span>
                  <span className="text-2xl font-display text-primary">
                    ${(product.price * quantity).toLocaleString('es-AR')}
                  </span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                disabled={showSuccess}
                className="w-full"
              >
                {showSuccess ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckIcon className="w-6 h-6" />
                    ¡Agregado al carrito!
                  </span>
                ) : (
                  'Agregar al carrito'
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <>
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[60] animate-fade-in"
            onClick={() => setShowImageModal(false)}
          />
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <div className="relative pointer-events-auto max-w-7xl max-h-[95vh] w-full h-full flex items-center justify-center">
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-neutral-700 hover:text-neutral-900 p-3 rounded-full shadow-lg transition-all z-10"
                aria-label="Cerrar imagen"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
}
