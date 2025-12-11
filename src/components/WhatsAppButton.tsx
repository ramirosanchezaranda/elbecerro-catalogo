import { useState } from 'react';
import { createPortal } from 'react-dom';
import { WhatsAppIcon, X } from '../icons';
import { UseCartReturn } from '../types';
import { Button } from './Button';
import { Badge } from './Badge';
import { WhatsAppChatForm } from './WhatsAppChatForm';

interface WhatsAppButtonProps {
  cart: UseCartReturn;
  phoneNumber: string;
  mode?: 'cart' | 'contact';
}

export function WhatsAppButton({ cart, phoneNumber, mode = 'contact' }: WhatsAppButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);
  const [showChatForm, setShowChatForm] = useState(false);

  const handleClick = () => {
    if (mode === 'cart') {
      // Modo carrito: verificar items y mostrar confirmación
      if (cart.cart.itemCount === 0) {
        setShowEmptyWarning(true);
        setTimeout(() => setShowEmptyWarning(false), 3000);
        return;
      }
      setShowModal(true);
    } else {
      // Modo contacto: mostrar formulario chat
      setShowChatForm(true);
    }
  };

  const handleConfirm = () => {
    const message = cart.getWhatsAppMessage();
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    setShowModal(false);
  };

  const buttonContent = (
    <>
      <button
        onClick={handleClick}
        aria-label="Realizar pedido por WhatsApp"
        style={{ 
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 2147483647,
          backgroundColor: '#25D366',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '3px solid white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.7)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          padding: '0'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 30px rgba(37, 211, 102, 0.9)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.7)';
        }}
      >
        <svg width="38" height="38" viewBox="0 0 24 24" fill="white" style={{ display: 'block' }}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>
      
      {cart.cart.itemCount > 0 && (
        <span style={{
          position: 'fixed',
          bottom: '76px',
          right: '16px',
          backgroundColor: '#D32F2F',
          color: 'white',
          fontSize: '12px',
          fontWeight: 'bold',
          borderRadius: '50%',
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid white',
          zIndex: 2147483647,
          pointerEvents: 'none'
        }}>
          {cart.cart.itemCount}
        </span>
      )}

      {/* Empty Cart Warning */}
      {showEmptyWarning && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-amber-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-semibold">Carrito vacío</p>
              <p className="text-sm">Agrega productos para realizar un pedido</p>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showModal && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setShowModal(false)}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4 animate-scale-in">
            <div className="bg-neutral-50 rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-[#25D366] p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <WhatsAppIcon className="w-8 h-8 text-white" />
                  <h2 className="text-2xl font-display text-white font-bold">
                    Confirmar Pedido
                  </h2>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                  aria-label="Cerrar"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <p className="text-neutral-700 mb-4">
                  Tu pedido incluye los siguientes productos:
                </p>
                
                <div className="space-y-3 mb-6">
                  {cart.cart.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white rounded-lg p-4 border border-neutral-200 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-semibold text-neutral-900">
                            {item.product.name}
                          </p>
                          <p className="text-sm text-neutral-600">
                            {item.quantity}kg × ${item.product.price.toLocaleString('es-AR')}
                          </p>
                        </div>
                      </div>
                      <Badge variant="primary" size="sm">
                        ${(item.product.price * item.quantity).toLocaleString('es-AR')}
                      </Badge>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="bg-primary/10 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-neutral-700">Total:</span>
                    <span className="text-2xl font-display font-bold text-primary">
                      ${cart.cart.total.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 mb-6">
                  Al confirmar, serás redirigido a WhatsApp para completar tu pedido.
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1 bg-[#25D366] hover:bg-[#20BA5A] flex items-center justify-center gap-2"
                    onClick={handleConfirm}
                  >
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                    Enviar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Chat Form for Contact */}
      <WhatsAppChatForm
        isOpen={showChatForm}
        onClose={() => setShowChatForm(false)}
        phoneNumber={phoneNumber}
      />
    </>
  );

  return createPortal(buttonContent, document.body);
}
