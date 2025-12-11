import { Button } from './Button';
import { Badge } from './Badge';
import { ShoppingCart, X, Trash2, Plus, Minus } from '../icons';
import { UseCartReturn } from '../types';

interface CartProps {
  cart: UseCartReturn;
  isOpen: boolean;
  onClose: () => void;
}

export function Cart({ cart, isOpen, onClose }: CartProps) {
  const { cart: cartState, removeFromCart, updateQuantity, clearCart } = cart;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Cart Panel */}
      <div className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-neutral-50 shadow-2xl z-50 animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="bg-primary p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-7 h-7 text-white" />
            <h2 className="text-2xl font-display text-white">Carrito</h2>
            {cartState.itemCount > 0 && (
              <Badge variant="accent" size="sm">
                {cartState.itemCount}
              </Badge>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6" style={{maxHeight: 'calc(100vh - 280px)'}}>
          {cartState.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-24 h-24 text-neutral-300 mb-4" />
              <h3 className="text-xl font-display text-neutral-700 mb-2">
                Tu carrito está vacío
              </h3>
              <p className="text-neutral-500">
                Agrega productos para comenzar tu pedido
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartState.items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-neutral-200"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-display text-lg text-neutral-900 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-accent font-semibold text-lg mb-3">
                        ${(item.product.price * item.quantity).toLocaleString('es-AR')}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (item.quantity > 1) {
                                updateQuantity(item.product.id, item.quantity - 1);
                              }
                            }}
                            className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="w-4 h-4 text-neutral-700" />
                          </button>
                          <span className="w-12 text-center font-semibold text-neutral-900">
                            {item.quantity}kg
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-4 h-4 text-neutral-700" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Clear Cart Button */}
              {cartState.items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full text-red-500 hover:bg-red-50 py-3 rounded-lg transition-colors font-medium"
                >
                  Vaciar carrito
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer with Total */}
        {cartState.items.length > 0 && (
          <div className="border-t border-neutral-200 p-6 bg-white space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-display text-neutral-700">Total</span>
              <span className="text-2xl font-display text-primary">
                ${cartState.total.toLocaleString('es-AR')}
              </span>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="w-full bg-[#25D366] hover:bg-[#20BA5A]"
              onClick={() => {
                const message = cart.getWhatsAppMessage();
                if (message) {
                  const whatsappUrl = `https://wa.me/+54 9 11 3291-7480?text=${message}`;
                  window.open(whatsappUrl, '_blank');
                  onClose();
                }
              }}
            >
              Enviar Pedido por WhatsApp
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              Seguir Comprando
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
