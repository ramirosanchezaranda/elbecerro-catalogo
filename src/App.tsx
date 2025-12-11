import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  NavBar, 
  Button, 
  Card, 
  Container, 
  Input, 
  WhatsAppButton,
  ProductDetailModal,
  WhatsAppChatForm,
  Tooltip,
  FloatingCartButton
} from './components';
import {
  ArrowRightIcon,
} from './icons';
import { useCart } from './hooks/useCart';
import { useSEO } from './hooks/useSEO';
import { Product } from './types';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const cart = useCart();
  const [hasAddedProduct, setHasAddedProduct] = useState(false);

  useSEO({
    title: 'El Becerro Premium - Carnicería en Ciudad Evita | Cortes Premium La Matanza',
    description: 'Carnicería premium en Ciudad Evita, La Matanza. Los mejores cortes de carne: Tomahawk, Ojo de Bife, Entraña, Vacío. Entrega a domicilio. Calidad garantizada. WhatsApp: 11 3291-7480',
    keywords: 'carnicería Ciudad Evita, carnicería La Matanza, carne premium, cortes de carne, asado argentino, parrilla, tomahawk, ojo de bife, entraña, vacío premium, bife de chorizo, entrega domicilio La Matanza, carnicería online Buenos Aires',
    canonicalUrl: 'https://elbecerropremium.com/'
  });

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    { label: 'Nosotros', href: '#nosotros' },
  ];

  const products: Product[] = [
    {
      id: '1',
      name: 'Tomahawk',
      description: 'Corte de ternera de res de consumo especial. Impresionante corte con hueso largo, perfecto para ocasiones especiales.',
      price: 15500,
      category: 'Especiales',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800',
      weight: '1.2-1.5kg',
      origin: 'Ternera Argentina',
      features: [
        'Corte con hueso largo',
        'Consumo especial',
        'Presentación espectacular',
        'Máximo sabor'
      ]
    },
    {
      id: '2',
      name: 'Chuletón de Ojo de Bife',
      description: 'Corte premium con hueso, jugoso y sabroso. El clásico de las parrillas argentinas.',
      price: 12800,
      category: 'Parrilla',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800',
      weight: '800g-1kg',
      origin: 'Res Argentina',
      features: [
        'Con hueso',
        'Marmoleo natural',
        'Corte grueso',
        'Ideal a la parrilla'
      ]
    },
    {
      id: '3',
      name: 'Ojo de Bife Porción',
      description: 'Porción individual del mejor ojo de bife, tierno y jugoso para una experiencia perfecta.',
      price: 11200,
      category: 'Parrilla',
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800',
      weight: '300-350g',
      origin: 'Res Argentina',
      features: [
        'Porción individual',
        'Corte tierno',
        'Sin hueso',
        'Cocción pareja'
      ]
    },
    {
      id: '4',
      name: 'Corazón de Vacío Premium',
      description: 'Corazón de vacío de ternera premium, el corte más jugoso y sabroso de la res.',
      price: 9800,
      category: 'Parrilla',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800',
      weight: '600-800g',
      origin: 'Ternera Argentina',
      features: [
        'Ternera premium',
        'Corte jugoso',
        'Textura única',
        'Sabor intenso'
      ]
    },
    {
      id: '5',
      name: 'Entraña',
      description: 'La favorita para el asado argentino. Entraña tierna y sabrosa, corte tradicional de excelencia.',
      price: 8500,
      category: 'Clásico',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
      weight: '400-500g',
      origin: 'Res Argentina',
      features: [
        'Corte tradicional',
        'Muy sabrosa',
        'Cocción rápida',
        'Ideal a la parrilla'
      ]
    },
    {
      id: '6',
      name: 'Lomo Desgrasado al Detalle',
      description: 'Lomo premium completamente desgrasado, cortado al detalle según tu preferencia.',
      price: 14200,
      category: 'Premium',
      image: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?w=800',
      weight: 'Al detalle',
      origin: 'Res Premium',
      features: [
        'Completamente desgrasado',
        'Corte personalizado',
        'Máxima terneza',
        'Sin desperdicio'
      ]
    },
    {
      id: '7',
      name: 'Bife de Chorizo Porción',
      description: 'Porción individual de bife de chorizo, el equilibrio perfecto entre sabor y terneza.',
      price: 10500,
      category: 'Parrilla',
      image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=800',
      weight: '300-400g',
      origin: 'Res Argentina',
      features: [
        'Porción individual',
        'Marmoleo equilibrado',
        'Sabor característico',
        'Versátil'
      ]
    },
    {
      id: '8',
      name: 'Asado Ventana del Medio',
      description: 'Corte especial de asado, la parte más tierna y sabrosa del costillar.',
      price: 7200,
      category: 'Asado',
      image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800',
      weight: '600-800g',
      origin: 'Res Argentina',
      features: [
        'Zona premium del costillar',
        'Extra tierno',
        'Con hueso',
        'Tradición argentina'
      ]
    },
    {
      id: '9',
      name: 'Hamburguesas de Asado Deshuesado',
      description: 'Hamburguesas artesanales elaboradas con asado deshuesado, jugosas y llenas de sabor.',
      price: 5800,
      category: 'Elaborados',
      image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=800',
      weight: '4 unidades de 150g',
      origin: 'Elaboración Propia',
      features: [
        'Asado deshuesado 100%',
        'Sin aditivos',
        'Jugosas',
        'Listas para la parrilla'
      ]
    },
    {
      id: '10',
      name: 'Milanesas Premium de Bife de Chorizo',
      description: 'Elaboradas con bife de chorizo, pan rallado seleccionado y Panko, ajo, perejil y huevo de campo.',
      price: 8900,
      category: 'Elaborados',
      image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800',
      weight: '4 unidades',
      origin: 'Elaboración Propia',
      features: [
        'Bife de chorizo premium',
        'Pan rallado + Panko',
        'Ajo, perejil y huevo de campo',
        'Elaboración artesanal'
      ]
    },
    {
      id: '11',
      name: 'Milanesa de Pechuga',
      description: 'Pechugas tiernas empanadas con pan rallado seleccionado, Panko, ajo, perejil y huevo de campo.',
      price: 6500,
      category: 'Elaborados',
      image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=800',
      weight: '4 unidades',
      origin: 'Elaboración Propia',
      features: [
        'Pechuga de pollo',
        'Pan rallado + Panko',
        'Ajo, perejil y huevo de campo',
        'Tiernas y jugosas'
      ]
    },
    {
      id: '12',
      name: 'Churrasco de los Dibujitos',
      description: 'Corte de autor en carne de ternera, especialmente diseñado para los más chicos de la casa.',
      price: 7800,
      category: 'Parrilla',
      image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=800',
      weight: '200-250g',
      origin: 'Ternera Argentina',
      features: [
        'Corte de autor',
        'Ternera tierna',
        'Ideal para niños',
        'Fácil de masticar'
      ]
    },
    {
      id: '13',
      name: 'Rack de Bife Especial',
      description: 'Presentación espectacular de costillar de bife, corte especial para compartir.',
      price: 13500,
      category: 'Especiales',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
      weight: '1-1.2kg',
      origin: 'Res Argentina',
      features: [
        'Presentación premium',
        'Ideal para compartir',
        'Corte con costillas',
        'Efecto visual impactante'
      ]
    },
  ];

  return (
    <>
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

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <Container>
          <div className="text-center max-w-6xl mx-auto space-y-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              {/* Título */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight animate-fade-in">
                  <span className="text-white">El Becerro</span>{' '}
                  <span className="text-gradient">Premium</span>
                  <br />
                  <span className="text-3xl md:text-5xl lg:text-6xl text-text-secondary">Carnicería de Excelencia en Ciudad Evita</span>
                </h1>
              </div>
              
              {/* Logo a la derecha */}
              <div className="animate-fade-in flex-shrink-0">
                <img 
                  src="/logo-becerro-sin fondo-w.png" 
                  alt="El Becerro Premium" 
                  className="w-48 md:w-56 lg:w-64"
                />
              </div>
            </div>
            
            <p className="text-2xl md:text-3xl text-text-secondary max-w-3xl mx-auto animate-fade-in leading-relaxed" style={{ animationDelay: '0.2s' }}>
              La mejor selección de cortes premium y frescos para tu mesa en La Matanza y alrededores.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Link to="/productos">
                <Button variant="primary" size="lg" rightIcon={<ArrowRightIcon size={20} />}>
                  Ver Catálogo
                </Button>
              </Link>
              <Button variant="outline" size="lg" onClick={() => setShowContactForm(true)}>
                Contactar
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="min-h-screen flex items-center justify-center py-24 px-4">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-gradient mb-6">
              Por Qué Elegirnos
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Compromiso con la excelencia en cada corte
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Cortes Premium',
                description: 'Selección exclusiva de los mejores cortes, madurados con precisión para máxima suavidad y sabor'
              },
              {
                title: 'Frescura Garantizada',
                description: 'Productos frescos diarios con cadena de frío controlada y estándares de calidad certificados'
              },
              {
                title: 'Asesoría Experta',
                description: 'Carniceros profesionales que te guiarán en la selección perfecta para cada preparación'
              }
            ].map((feature, index) => (
              <Card 
                key={index} 
                variant="elevated" 
                hover
                padding="lg"
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-6">
                  <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent"></div>
                  <h3 className="text-2xl font-bold text-text">{feature.title}</h3>
                  <p className="text-lg text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section className="min-h-screen flex items-center justify-center py-24 px-4">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-gradient mb-6">
              Cortes Destacados
            </h2>
            <p className="text-2xl text-text-secondary">
              Los favoritos de nuestros clientes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, index) => (
              <Card 
                key={product.id}
                variant="elevated" 
                padding="none" 
                hover
                className="overflow-hidden group animate-scale-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="aspect-square bg-neutral-800 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-text">
                      {product.name}
                    </h3>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-2xl font-bold text-gradient">
                      ${product.price.toLocaleString('es-AR')}/kg
                    </span>
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Ver Más
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-xl text-text-secondary mb-6">
              ¿Buscás algo especial? Consultanos por cortes personalizados
            </p>
            <Button 
              variant="primary" 
              size="lg" 
              rightIcon={<ArrowRightIcon size={20} />}
              onClick={() => setShowContactForm(true)}
            >
              Contactar por WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      {/* About Section - Nosotros */}
      <section id="nosotros" className="min-h-screen flex items-center justify-center py-24 px-4">
        <Container>
          <Card variant="glass" padding="lg" className="backdrop-blur-xl bg-black/60 border border-white/20">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-5xl md:text-6xl font-display font-bold text-gradient">
                  Nosotros
                </h2>
              <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                <p>
                  En <span className="text-accent font-semibold">El Becerro Premium</span>, nos dedicamos a ofrecer 
                  la más alta calidad en cortes de carne desde hace más de 20 años. Nuestra pasión por la 
                  excelencia nos ha convertido en la carnicería de confianza de las familias argentinas.
                </p>
                <p>
                  Trabajamos directamente con productores locales seleccionados, garantizando la trazabilidad 
                  y frescura de cada corte. Nuestro equipo de carniceros expertos cuenta con décadas de 
                  experiencia en el arte del desposte y la preparación de carnes premium.
                </p>
                <p>
                  Desde cortes tradicionales hasta creaciones de autor, cada producto es tratado con el 
                  máximo cuidado y profesionalismo. Nuestra misión es llevar a tu mesa los mejores sabores 
                  de la carne argentina.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-primary mb-2">20+</div>
                  <div className="text-sm text-text-secondary">Años de Experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-text-secondary">Calidad Garantizada</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-primary mb-2">5★</div>
                  <div className="text-sm text-text-secondary">Clientes Satisfechos</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card variant="elevated" padding="none" className="overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800" 
                  alt="Carnicería El Becerro Premium"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-display font-bold mb-2">
                    Tradición & Calidad
                  </h3>
                  <p className="text-lg opacity-90">
                    Desde 2005 sirviendo las mejores carnes
                  </p>
                </div>
              </Card>
            </div>
          </div>
          </Card>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center justify-center py-24 px-4">
        <Container maxWidth="lg">
          <Card variant="elevated" className="overflow-hidden">
            <div className="relative p-16 md:p-20 text-center space-y-10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 backdrop-blur-xl" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-display font-bold text-gradient mb-6">
                  Pedidos y Reservas
                </h2>
                <p className="text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
                  Hacé tu pedido con anticipación y asegurá los mejores cortes para tu próximo asado
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-xl mx-auto">
                  <Input
                    type="tel"
                    placeholder="Tu teléfono"
                    size="lg"
                    fullWidth
                  />
                  <Button 
                    variant="primary" 
                    size="lg"
                    onClick={() => setShowContactForm(true)}
                  >
                    Contactar
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-white/10">
        <Container>
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-3">
              <img 
                src="/logo-becerro-sin fondo-w.png" 
                alt="El Becerro Premium" 
                className="w-20 h-20 object-contain"
              />
              <div className="text-left">
                <span className="text-2xl font-display font-bold text-gradient block">
                  El Becerro Premium
                </span>
                <span className="text-sm text-text-tertiary">
                  Carnicería de Excelencia
                </span>
              </div>
            </div>
            <p className="text-lg text-text-secondary">
              © 2025 El Becerro Premium. Todos los derechos reservados.
            </p>
            <div className="flex justify-center gap-8 text-lg">
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                Términos
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                Privacidad
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                Contacto
              </a>
            </div>
          </div>
        </Container>
      </footer>

      {/* Modals */}
      <WhatsAppChatForm
        isOpen={showContactForm}
        onClose={() => setShowContactForm(false)}
        phoneNumber="+54 9 11 3291-7480"
      />
      
      <ProductDetailModal
        product={selectedProduct}
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        cart={cart}
        onProductAdded={() => setHasAddedProduct(true)}
      />

      {/* Tooltip después de agregar producto */}
      {hasAddedProduct && cart.cart.itemCount > 0 && (
        <Tooltip
          isOpen={true}
          onClose={() => setHasAddedProduct(false)}
          targetElement={document.querySelector('[aria-label="Ver carrito"]') as HTMLElement}
          message="¡Producto agregado! Hacé click en el carrito dorado para ver tu pedido."
          step={1}
          totalSteps={1}
          onNext={() => setHasAddedProduct(false)}
          position="right"
        />
      )}
    </div>
    
    {/* Floating Buttons - Outside relative container */}
    <FloatingCartButton cart={cart} />
    <WhatsAppButton 
      cart={cart} 
      phoneNumber="+54 9 11 3291-7480"
      mode="contact"
    />
    </>
  );
}

export default App;
