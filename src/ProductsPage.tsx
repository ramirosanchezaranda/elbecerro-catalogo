import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  NavBar,
  Button,
  Card,
  Container,
  Input,
  Badge,
  Select,
  ProductDetailModal,
  WhatsAppButton,
} from './components';
import type { SelectOption } from './components';
import {
  HomeIcon,
  CartIcon,
  HeartIcon,
  SearchIcon,
  UserIcon,
  FilterIcon,
} from './icons';
import { useCart } from './hooks/useCart';
import { Product } from './types';

// Todos los productos del catálogo
const allProducts: Product[] = [
  {
    id: '1',
    name: 'Tomahawk',
    description: 'Corte de ternera de res de consumo especial. Impresionante corte con hueso largo, perfecto para ocasiones especiales.',
    price: 15500,
    category: 'Exclusivo',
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
    category: 'Premium',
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
    category: 'Premium',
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
    category: 'Premium',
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
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800',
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
    category: 'Clásico',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800',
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
    category: 'Especial',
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
    category: 'Artesanal',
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
    category: 'Artesanal',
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
    category: 'Artesanal',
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
    category: 'Autor',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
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
    category: 'Especial',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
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

const categories = ['Todos', 'Premium', 'Exclusivo', 'Clásico', 'Especial', 'Artesanal', 'Autor'];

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

  const navItems = [
    { label: 'Inicio', href: '/', icon: <HomeIcon size={18} /> },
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
        actions={
          <Link to="/carrito">
            <Button
              variant="ghost"
              size="sm"
            >
              <CartIcon size={18} />
              {cart.cart.itemCount > 0 && (
                <span className="ml-1 text-xs font-bold">
                  ({cart.cart.itemCount})
                </span>
              )}
            </Button>
          </Link>
        }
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
            <div className="w-full lg:w-auto lg:min-w-[250px]">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Ordenar por"
              />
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
                    <Badge
                      variant="primary"
                      size="sm"
                      className="absolute top-4 left-4"
                    >
                      {product.category}
                    </Badge>
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold text-text line-clamp-2 flex-1">
                        {product.name}
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <HeartIcon size={18} />
                      </Button>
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
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center font-bold text-white shadow-lg text-2xl">
                🥩
              </div>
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

      {/* Floating Components */}
      <WhatsAppButton 
        cart={cart} 
        phoneNumber="+5491112345678"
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
