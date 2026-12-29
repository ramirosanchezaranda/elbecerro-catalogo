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

  useSEO({
    title: 'El Becerro Premium - Carnicería en Ciudad Evita | Cortes Premium',
    description: 'Carnicería premium en Ciudad Evita y alrededores. Los mejores cortes de carne: Tomahawk, Ojo de Bife, Entraña, Vacío. Entrega a domicilio. Calidad garantizada. WhatsApp: 11 3291-7480',
    keywords: 'carnicería Ciudad Evita, carnicería alrededores, carne premium, cortes de carne, asado argentino, parrilla, tomahawk, ojo de bife, entraña, vacío premium, bife de chorizo, entrega domicilio, carnicería online Buenos Aires',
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
      price: 35000,
      category: 'Especiales',
      image: '/Tomahawk.jpg',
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
      name: 'Rack Ojo de Bife',
      description: 'Presentación espectacular de costillar de ojo de bife, corte especial para compartir.',
      price: 35000,
      category: 'Especiales',
      image: '/Rack-Ojo.jpg',
      weight: '1-1.2kg',
      origin: 'Res Argentina',
      features: [
        'Presentación premium',
        'Ideal para compartir',
        'Corte con costillas',
        'Efecto visual impactante'
      ]
    },
    {
      id: '3',
      name: 'Ojo de Bife',
      description: 'Corte premium, jugoso y sabroso. El clásico de las parrillas argentinas.',
      price: 35000,
      category: 'Parrilla',
      image: '/ojodebife.jpg',
      weight: 'Por kg',
      origin: 'Res Argentina',
      features: [
        'Marmoleo natural',
        'Corte grueso',
        'Ideal a la parrilla',
        'Máximo sabor'
      ]
    },
    {
      id: '4',
      name: 'Corazón de Vacío Premium',
      description: 'Corazón de vacío de ternera premium, el corte más jugoso y sabroso de la res.',
      price: 26000,
      category: 'Parrilla',
      image: '/corazon-de-vacío.jpg',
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
      name: 'Lomo Desgrasado al Detalle',
      description: 'Lomo premium completamente desgrasado, cortado al detalle según tu preferencia.',
      price: 28000,
      category: 'Premium',
      image: '/Lomo.jpg',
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
      id: '6',
      name: 'Milanesa Bife de Chorizo',
      description: 'Milanesas elaboradas con bife de chorizo, pan rallado seleccionado y Panko, ajo, perejil y huevo de campo.',
      price: 28000,
      category: 'Elaborados',
      image: '/mila-bifechorizo.jpg',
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
      id: '7',
      name: 'Asado Ventana del Medio',
      description: 'Corte especial de asado, la parte más tierna y sabrosa del costillar.',
      price: 23000,
      category: 'Asado',
      image: '/Asado-del-medio.jpg',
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
      id: '8',
      name: 'Picada de Asado',
      description: 'Asado picado de primera calidad, ideal para rellenos, empanadas o para preparar tus recetas favoritas.',
      price: 22000,
      category: 'Elaborados',
      image: '/picadadeasado.jpg',
      weight: 'Por kg',
      origin: 'Res Argentina',
      features: [
        'Carne de primera',
        'Picado fresco',
        'Versátil',
        'Ideal para cocinar'
      ]
    },
    {
      id: '9',
      name: 'Hamburguesas Gourmet',
      description: 'Hamburguesas especiales elaboradas con carne seleccionada de primera calidad, jugosas y llenas de sabor.',
      price: 22000,
      category: 'Elaborados',
      image: '/hamburguesadeasado.jpg',
      weight: '4 unidades',
      origin: 'Elaboración Propia',
      features: [
        'Carne seleccionada 100%',
        'Sin aditivos',
        'Jugosas',
        'Listas para la parrilla'
      ]
    },
    {
      id: '10',
      name: 'Bife Parrillero',
      description: 'Bife ideal para la parrilla, tierno y jugoso. Perfecto para un asado tradicional.',
      price: 14000,
      category: 'Parrilla',
      image: '/bife-parrillero.jpg',
      weight: 'Por kg',
      origin: 'Res Argentina',
      features: [
        'Corte tierno',
        'Ideal a la parrilla',
        'Sabor característico',
        'Versátil'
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
              La mejor selección de cortes premium y frescos para tu mesa en Ciudad Evita y alrededores.
            </p>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto animate-fade-in border border-white/20" style={{ animationDelay: '0.3s' }}>
              <p className="text-lg md:text-xl text-white font-medium text-center">
                📦 Realizá tu pedido con 1 día de anticipación, de lunes a viernes
                <br />
                <span className="text-accent">Envío sin cargo</span> en compras desde <span className="text-accent font-bold">$80.000</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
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
                title: 'Conservación y Maduración',
                description: 'Sistema de conservación controlada que preserva el sabor, la textura y la calidad del corte, favoreciendo una maduración natural para una carne más tierna y confiable.'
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
            <div className="relative px-6 py-12 sm:p-16 md:p-20 text-center space-y-10">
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
            <p className="text-sm text-text-tertiary">
              Creado por{' '}
              <a 
                href="https://etercore.vercel.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors font-medium"
              >
                eterCore
              </a>
              {' '}y{' '}
              <a 
                href="https://rasadesign.studio" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors font-medium"
              >
                Ramiro Sánchez Aranda
              </a>
            </p>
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
      />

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
