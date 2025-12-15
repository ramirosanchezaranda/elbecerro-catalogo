import { useState } from 'react';
import {
  NavBar,
  Button,
  Card,
  Container,
  Input,
  ProductDetailModal,
  WhatsAppButton,
  FloatingCartButton,
} from './components';
import type { SelectOption } from './components';
import {
  SearchIcon,
  FilterIcon,
} from './icons';
import { useCart } from './hooks/useCart';
import { useSEO } from './hooks/useSEO';
import { Product } from './types';

// Todos los productos del catálogo
const allProducts: Product[] = [
  {
    id: '1',
    name: 'Tomahawk',
    description: 'Corte de ternera de res de consumo especial. Impresionante corte con hueso largo, perfecto para ocasiones especiales.',
    price: 35000,
    category: 'Tomahawk',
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
    category: 'Rack',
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
    category: 'Ojo de Bife',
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
    category: 'Lomo',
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
    category: 'Milanesas',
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
    category: 'Asado',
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
    category: 'Hamburguesas',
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

const categories = ['Todos', 'Tomahawk', 'Rack', 'Ojo de Bife', 'Lomo', 'Asado', 'Parrilla', 'Hamburguesas', 'Milanesas'];

const sortOptions: SelectOption[] = [
  { value: 'default', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'name', label: 'Nombre A-Z' },
];

function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const cart = useCart();

  useSEO({
    title: 'Productos - El Becerro Premium | Catálogo Completo de Cortes Premium Ciudad Evita',
    description: 'Catálogo completo de carnes premium en Ciudad Evita. Tomahawk, Ojo de Bife, Entraña, Vacío, Bife de Chorizo, Milanesas, Hamburguesas artesanales. Precios actualizados. Pedidos online.',
    keywords: 'catálogo carnes premium, precios carne Ciudad Evita, comprar carne online alrededores, tomahawk precio, ojo de bife, entraña, vacío premium, milanesas artesanales, hamburguesas de asado',
    canonicalUrl: 'https://elbecerropremium.com/productos'
  });

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    { label: 'Nosotros', href: '/#about' },
  ];

  // Filtrar y ordenar productos
  const filteredProducts = allProducts
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 backdrop-blur-sm bg-black/30 -z-10" />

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

      {/* Header */}
      <section className="pt-32 pb-16 px-4">
        <Container>
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient mb-6">
              Nuestros Productos
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto">
              Explorá nuestro catálogo completo de carnes premium y productos artesanales
            </p>
          </div>

          {/* Search Bar */}
          <Card variant="glass" padding="md" className="max-w-3xl mx-auto">
            <Input
              type="search"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<SearchIcon size={20} />}
              size="lg"
              fullWidth
            />
          </Card>
        </Container>
      </section>

      {/* Filters */}
      <section className="py-8 px-4">
        <Container>
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Category Filter */}
            <div className="w-full lg:w-auto">
              <div className="flex items-center gap-3 mb-4">
                <FilterIcon size={20} className="text-text-secondary" />
                <span className="font-semibold text-text">Categorías</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="w-full lg:w-auto lg:min-w-[300px]">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-semibold text-text">Ordenar por</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {sortOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={sortBy === option.value ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSortBy(option.value)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-8 text-text-secondary">
            Mostrando {filteredProducts.length} de {allProducts.length} productos
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4 pb-32">
        <Container>
          {filteredProducts.length === 0 ? (
            <Card variant="glass" padding="lg" className="text-center py-16">
              <SearchIcon size={64} className="text-text-tertiary mx-auto mb-4" />
              <h3 className="text-2xl font-display font-bold text-text mb-2">
                No se encontraron productos
              </h3>
              <p className="text-text-secondary mb-6">
                Intentá con otros términos de búsqueda o categorías
              </p>
              <Button
                variant="primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todos');
                }}
              >
                Ver todos los productos
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <Card
                  key={product.id}
                  variant="elevated"
                  padding="none"
                  hover
                  className="overflow-hidden group animate-scale-in cursor-pointer"
                  style={{ animationDelay: `${(index % 12) * 0.05}s` }}
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="aspect-square bg-neutral-800 overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="mb-3">
                      <h3 className="text-xl font-semibold text-white">
                        {product.name}
                      </h3>
                    </div>

                    <p className="text-sm text-text-secondary line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-xl font-bold text-gradient">
                        ${product.price.toLocaleString('es-AR')}/kg
                      </span>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                      >
                        Ver Más
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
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
                href="https://etercore.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors font-medium"
              >
                eterCore
              </a>
              {' '}y{' '}
              <a 
                href="https://portafolio-rfosa.vercel.app/" 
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

      {/* Floating Components */}
      <FloatingCartButton cart={cart} />
      <WhatsAppButton 
        cart={cart} 
        phoneNumber="+54 9 11 3291-7480"
        mode="contact"
      />

      <ProductDetailModal
        product={selectedProduct}
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        cart={cart}
      />
    </div>
  );
}

export default ProductsPage;
