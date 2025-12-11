import { Link, useNavigate } from 'react-router-dom';
import {
  NavBar,
  Button,
  Container,
  Badge,
  WhatsAppButton,
} from './components';
import {
  HomeIcon,
  CartIcon,
  ArrowLeftIcon,
  Trash2,
  Plus,
  Minus,
} from './icons';
import { useCart } from './hooks/useCart';

function CartPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const cartState = cart.cart;

  const navItems = [
    { label: 'Inicio', href: '/', icon: <HomeIcon size={18} /> },
    { label: 'Productos', href: '/productos' },
    { label: 'Nosotros', href: '/#nosotros' },
  ];

  const handleWhatsApp = () => {
    const message = cart.getWhatsAppMessage();
    if (message) {
      const whatsappUrl = `https://wa.me/+5491112345678?text=${message}`;
      window.open(whatsappUrl, '_blank');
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
        actions={
          <div className="relative p-3 rounded-lg bg-white/10">
            <CartIcon size={24} className="text-white" />
            {cartState.itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-neutral-900">
                {cartState.itemCount}
              </span>
            )}
          </div>
        }
      />

      {/* Cart Content */}
      <div className="pt-24 pb-12 px-4">
        <Container>
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="md"
                onClick={() => navigate(-1)}
                leftIcon={<ArrowLeftIcon size={20} />}
              >
                Volver
              </Button>
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient">
                  Mi Carrito
                </h1>
                {cartState.itemCount > 0 && (
                  <p className="text-text-secondary mt-2">
                    {cartState.itemCount} {cartState.itemCount === 1 ? 'producto' : 'productos'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Empty State */}
          {cartState.items.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center max-w-2xl mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <CartIcon size={48} className="text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold text-white mb-4">
                Tu carrito está vacío
              </h2>
              <p className="text-text-secondary mb-8 text-lg">
                Agrega productos de nuestra selección premium para comenzar tu pedido
              </p>
              <Link to="/productos">
                <Button variant="primary" size="lg">
                  Ver Productos
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Products List */}
              <div className="lg:col-span-2 space-y-4">
                {cartState.items.map((item) => (
                  <div
                    key={item.product.id}
                    className="glass-strong rounded-2xl p-6 animate-fade-in"
                  >
                    <div className="flex gap-6">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-32 h-32 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-display text-2xl text-white mb-1">
                              {item.product.name}
                            </h3>
                            <Badge variant="primary" size="sm">
                              {item.product.category}
                            </Badge>
                          </div>
                          <button
                            onClick={() => cart.removeFromCart(item.product.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/20 p-2 rounded-lg transition-colors"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>

                        <p className="text-text-secondary mb-4 line-clamp-2">
                          {item.product.description}
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  cart.updateQuantity(item.product.id, item.quantity - 1);
                                }
                              }}
                              className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/20 flex items-center justify-center transition-colors"
                              aria-label="Disminuir cantidad"
                              disabled={item.quantity === 1}
                            >
                              <Minus className="w-5 h-5 text-white" />
                            </button>
                            <span className="w-16 text-center font-bold text-white text-xl">
                              {item.quantity}kg
                            </span>
                            <button
                              onClick={() =>
                                cart.updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/20 flex items-center justify-center transition-colors"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="w-5 h-5 text-white" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-text-secondary text-sm mb-1">
                              ${item.product.price.toLocaleString('es-AR')} / kg
                            </p>
                            <p className="text-accent font-bold text-2xl">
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
                  className="w-full glass rounded-xl py-4 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-medium"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Trash2 className="w-5 h-5" />
                    Vaciar carrito
                  </div>
                </button>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="glass-strong rounded-2xl p-6 sticky top-24 space-y-6">
                  <h3 className="text-2xl font-display font-bold text-white">
                    Resumen del Pedido
                  </h3>

                  <div className="space-y-3 border-b border-white/10 pb-6">
                    <div className="flex items-center justify-between text-text-secondary">
                      <span>Subtotal</span>
                      <span>${cartState.total.toLocaleString('es-AR')}</span>
                    </div>
                    <div className="flex items-center justify-between text-text-secondary">
                      <span>Productos</span>
                      <span>{cartState.itemCount}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">Total</span>
                    <span className="text-3xl font-display font-bold text-gradient">
                      ${cartState.total.toLocaleString('es-AR')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full bg-[#25D366] hover:bg-[#20BA5A]"
                      onClick={handleWhatsApp}
                    >
                      Enviar Pedido por WhatsApp
                    </Button>
                    <Link to="/productos" className="block">
                      <Button variant="outline" size="lg" className="w-full">
                        Seguir Comprando
                      </Button>
                    </Link>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm text-text-secondary text-center">
                      Al confirmar, serás redirigido a WhatsApp para completar tu pedido
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </div>

      {/* WhatsApp Button */}
      <WhatsAppButton 
        cart={cart} 
        phoneNumber="+5491112345678"
        mode="contact"
      />
    </div>
  );
}

export default CartPage;
