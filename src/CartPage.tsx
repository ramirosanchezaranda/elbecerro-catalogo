import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  NavBar,
  Button,
  Container,
  Badge,
  WhatsAppButton,
  Input,
  FloatingCartButton,
} from './components';
import {
  CartIcon,
  ArrowLeftIcon,
  Trash2,
  Plus,
  Minus,
} from './icons';
import { useCart } from './hooks/useCart';
import { useSEO } from './hooks/useSEO';

interface CheckoutForm {
  nombre: string;
  direccion: string;
  localidad: string;
  barrio: string;
  celular: string;
  email: string;
  metodoPago: string;
}

function CartPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const cartState = cart.cart;
  const [formData, setFormData] = useState<CheckoutForm>({
    nombre: '',
    direccion: '',
    localidad: '',
    barrio: '',
    celular: '',
    email: '',
    metodoPago: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<CheckoutForm>>({});

  useSEO({
    title: 'Carrito de Compras - El Becerro Premium | Finalizar Pedido Ciudad Evita',
    description: 'Finalizá tu pedido de carnes premium. Entrega a domicilio en Ciudad Evita y La Matanza. Pago en efectivo, transferencia o Mercado Pago. WhatsApp: 11 3291-7480',
    keywords: 'pedido online carnes, entrega domicilio La Matanza, carrito compras carnicería, envío carnes Ciudad Evita',
    canonicalUrl: 'https://elbecerropremium.com/carrito'
  });

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    { label: 'Nosotros', href: '/#nosotros' },
  ];

  const validateForm = (): boolean => {
    const errors: Partial<CheckoutForm> = {};
    
    if (!formData.nombre.trim()) errors.nombre = 'El nombre es obligatorio';
    if (!formData.direccion.trim()) errors.direccion = 'La dirección es obligatoria';
    if (!formData.localidad.trim()) errors.localidad = 'La localidad es obligatoria';
    if (!formData.barrio.trim()) errors.barrio = 'El barrio es obligatorio';
    if (!formData.celular.trim()) errors.celular = 'El celular es obligatorio';
    if (!formData.email.trim()) errors.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email inválido';
    }
    if (!formData.metodoPago) errors.metodoPago = 'Seleccioná un método de pago';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) {
      return;
    }
    
    let message = '🥩 *Pedido El Becerro Premium*\n\n';
    
    cartState.items.forEach((item) => {
      message += `• ${item.product.name}\n`;
      message += `  Cantidad: ${item.quantity}kg\n`;
      message += `  Precio: $${(item.product.price * item.quantity).toLocaleString('es-AR')}\n\n`;
    });

    message += `*Total: $${cartState.total.toLocaleString('es-AR')}*\n\n`;
    message += `📋 *Datos de Entrega*\n`;
    message += `Nombre: ${formData.nombre}\n`;
    message += `Dirección: ${formData.direccion}\n`;
    message += `Localidad: ${formData.localidad}\n`;
    message += `Barrio: ${formData.barrio}\n`;
    message += `Celular: ${formData.celular}\n`;
    message += `Email: ${formData.email}\n`;
    message += `Método de Pago: ${formData.metodoPago}\n\n`;
    message += '¡Gracias por tu pedido! 🙌';

    const whatsappUrl = `https://wa.me/5491132917480?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 bg-black/10 md:backdrop-blur-sm md:bg-black/30 -z-10" />
      
      {/* Navigation */}
      <NavBar
        logo={
          <div className="flex items-center gap-2">
            <img 
              src="/logo-minimo-1.png" 
              alt="El Becerro Premium" 
              className="w-10 h-10 rounded-xl shadow-lg"
            />
            <span className="text-xl font-display font-bold">
              <span className="text-white">El Becerro</span>{' '}
              <span className="text-gradient">Premium</span>
            </span>
          </div>
        }
        items={navItems}
      />

      {/* Cart Content */}
      <div className="pt-20 md:pt-24 pb-8 md:pb-12 px-3 sm:px-4">
        <Container>
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                leftIcon={<ArrowLeftIcon size={18} />}
                className="self-start"
              >
                Volver
              </Button>
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient">
                  Mi Carrito
                </h1>
                {cartState.itemCount > 0 && (
                  <p className="text-text-secondary mt-1 md:mt-2 text-sm md:text-base">
                    {cartState.itemCount} {cartState.itemCount === 1 ? 'producto' : 'productos'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Empty State */}
          {cartState.items.length === 0 ? (
            <div className="glass-strong rounded-2xl p-6 sm:p-8 md:p-12 text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <CartIcon size={40} className="text-primary sm:w-12 sm:h-12" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3 sm:mb-4">
                Tu carrito está vacío
              </h2>
              <p className="text-text-secondary mb-6 sm:mb-8 text-base sm:text-lg">
                Agrega productos de nuestra selección premium para comenzar tu pedido
              </p>
              <Link to="/productos">
                <Button variant="primary" size="lg">
                  Ver Productos
                </Button>
              </Link>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
              {/* Products List */}
              <div className="space-y-3 md:space-y-4">
                {cartState.items.map((item) => (
                  <div
                    key={item.product.id}
                    className="glass-strong rounded-xl md:rounded-2xl p-4 md:p-6 animate-fade-in"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full sm:w-24 md:w-32 h-48 sm:h-24 md:h-32 object-cover rounded-xl flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2 md:mb-3 gap-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-display text-lg sm:text-xl md:text-2xl text-white mb-1 truncate">
                              {item.product.name}
                            </h3>
                            <Badge variant="primary" size="sm">
                              {item.product.category}
                            </Badge>
                          </div>
                          <button
                            onClick={() => cart.removeFromCart(item.product.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/20 p-2 rounded-lg transition-colors flex-shrink-0"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                          </button>
                        </div>

                        <p className="text-text-secondary mb-3 md:mb-4 line-clamp-2 text-sm md:text-base">
                          {item.product.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 md:gap-3">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  cart.updateQuantity(item.product.id, item.quantity - 1);
                                }
                              }}
                              className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/20 flex items-center justify-center transition-colors"
                              aria-label="Disminuir cantidad"
                              disabled={item.quantity === 1}
                            >
                              <Minus className="w-4 h-4 md:w-5 md:h-5 text-white" />
                            </button>
                            <span className="w-14 md:w-16 text-center font-bold text-white text-lg md:text-xl">
                              {item.quantity}kg
                            </span>
                            <button
                              onClick={() =>
                                cart.updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/20 flex items-center justify-center transition-colors"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="w-4 h-4 md:w-5 md:h-5 text-white" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right sm:text-left">
                            <p className="text-text-secondary text-xs md:text-sm mb-1">
                              ${item.product.price.toLocaleString('es-AR')} / kg
                            </p>
                            <p className="text-accent font-bold text-xl md:text-2xl">
                              ${(item.product.price * item.quantity).toLocaleString('es-AR')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Clear Cart */}
                <button
                  onClick={cart.clearCart}
                  className="w-full glass rounded-xl py-3 md:py-4 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-medium text-sm md:text-base"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                    Vaciar carrito
                  </div>
                </button>
              </div>

              {/* Checkout Form */}
              <div className="glass-strong rounded-xl md:rounded-2xl p-4 md:p-6 space-y-3 md:space-y-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 md:mb-4">
                  Datos de Entrega
                </h3>

                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <Input
                        label="Nombre *"
                        placeholder="Tu nombre completo"
                        value={formData.nombre}
                        onChange={(e) => handleInputChange('nombre', e.target.value)}
                        className="bg-black/50"
                        fullWidth
                      />
                      {formErrors.nombre && (
                        <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.nombre}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        label="Dirección *"
                        placeholder="Calle y número"
                        value={formData.direccion}
                        onChange={(e) => handleInputChange('direccion', e.target.value)}
                        className="bg-black/50"
                        fullWidth
                      />
                      {formErrors.direccion && (
                        <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.direccion}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <Input
                          label="Localidad *"
                          placeholder="Localidad"
                          value={formData.localidad}
                          onChange={(e) => handleInputChange('localidad', e.target.value)}
                          className="bg-black/50"
                          fullWidth
                        />
                        {formErrors.localidad && (
                          <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.localidad}</p>
                        )}
                      </div>
                      <div>
                        <Input
                          label="Barrio *"
                          placeholder="Barrio"
                          value={formData.barrio}
                          onChange={(e) => handleInputChange('barrio', e.target.value)}
                          className="bg-black/50"
                          fullWidth
                        />
                        {formErrors.barrio && (
                          <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.barrio}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Input
                        label="Celular *"
                        placeholder="Ej: 11 1234-5678"
                        value={formData.celular}
                        onChange={(e) => handleInputChange('celular', e.target.value)}
                        className="bg-black/50"
                        fullWidth
                      />
                      {formErrors.celular && (
                        <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.celular}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        label="Email *"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="bg-black/50"
                        fullWidth
                      />
                      {formErrors.email && (
                        <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text-secondary mb-2">
                        Método de Pago *
                      </label>
                      <select
                        value={formData.metodoPago}
                        onChange={(e) => handleInputChange('metodoPago', e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-black/50 border border-white/20 text-white focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                        style={{ 
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 0.75rem center',
                          backgroundSize: '1.5rem'
                        }}
                      >
                        <option value="" disabled style={{ backgroundColor: '#1a1a1a' }}>Seleccioná un método</option>
                        <option value="Efectivo" style={{ backgroundColor: '#1a1a1a' }}>Efectivo</option>
                        <option value="Transferencia" style={{ backgroundColor: '#1a1a1a' }}>Transferencia Bancaria</option>
                        <option value="Mercado Pago" style={{ backgroundColor: '#1a1a1a' }}>Mercado Pago</option>
                        <option value="Tarjeta de Débito" style={{ backgroundColor: '#1a1a1a' }}>Tarjeta de Débito</option>
                        <option value="Tarjeta de Crédito" style={{ backgroundColor: '#1a1a1a' }}>Tarjeta de Crédito</option>
                      </select>
                      {formErrors.metodoPago && (
                        <p className="text-red-400 text-xs md:text-sm mt-1">{formErrors.metodoPago}</p>
                      )}
                    </div>
                  </div>
                </div>

              {/* Summary */}
              <div className="glass-strong rounded-xl md:rounded-2xl p-4 md:p-6 space-y-4 md:space-y-6" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                  Resumen del Pedido
                </h3>

                <div className="space-y-2 md:space-y-3 border-b border-white/10 pb-4 md:pb-6">
                  <div className="flex items-center justify-between text-text-secondary text-sm md:text-base">
                    <span>Subtotal</span>
                    <span>${cartState.total.toLocaleString('es-AR')}</span>
                  </div>
                  <div className="flex items-center justify-between text-text-secondary text-sm md:text-base">
                    <span>Productos</span>
                    <span>{cartState.itemCount}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg md:text-xl font-bold text-white">Total</span>
                  <span className="text-2xl md:text-3xl font-display font-bold text-gradient">
                    ${cartState.total.toLocaleString('es-AR')}
                  </span>
                </div>

                <div className="space-y-2 md:space-y-3">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-sm md:text-base py-3 md:py-4"
                    onClick={handleWhatsApp}
                  >
                    Enviar Pedido por WhatsApp
                  </Button>
                  <Link to="/productos" className="block">
                    <Button variant="outline" size="md" className="w-full text-sm md:text-base py-3 md:py-4">
                      Seguir Comprando
                    </Button>
                  </Link>
                </div>

                <div className="bg-white/5 rounded-xl p-3 md:p-4">
                  <p className="text-xs md:text-sm text-text-secondary text-center">
                    Completá el formulario y serás redirigido a WhatsApp
                  </p>
                </div>
              </div>
            </div>
          )}
        </Container>
      </div>

      {/* Floating Buttons */}
      <FloatingCartButton cart={cart} />
      <WhatsAppButton 
        cart={cart} 
        phoneNumber="+54 9 11 3291-7480"
        mode="contact"
      />
    </div>
  );
}

export default CartPage;
