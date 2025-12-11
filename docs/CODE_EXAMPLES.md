# Ejemplos de Código - El Becerro Premium

## 🎯 Ejemplos Rápidos

### 1. Página Básica con Hero Section

```tsx
import { Container, Button, Badge } from './components';
import { ArrowRightIcon } from './icons';

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-radial from-neutral-900 via-neutral-950 to-black">
      <section className="pt-32 pb-20 px-4">
        <Container maxWidth="lg">
          <div className="text-center space-y-8">
            <Badge variant="accent" size="md">
              ✨ Nuevo Lanzamiento
            </Badge>
            
            <h1 className="text-6xl font-display font-bold text-gradient">
              Tu Título Premium
            </h1>
            
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Descripción que cautiva a tu audiencia
            </p>
            
            <Button 
              variant="primary" 
              size="lg"
              rightIcon={<ArrowRightIcon size={20} />}
            >
              Comenzar Ahora
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
```

### 2. Grid de Tarjetas

```tsx
import { Card, Badge, Button } from './components';
import { StarIcon } from './icons';

function FeaturesGrid() {
  const features = [
    { icon: '🎯', title: 'Feature 1', description: 'Descripción' },
    { icon: '⚡', title: 'Feature 2', description: 'Descripción' },
    { icon: '🌟', title: 'Feature 3', description: 'Descripción' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <Card key={index} variant="glass" hover>
          <div className="text-center space-y-4">
            <div className="text-5xl">{feature.icon}</div>
            <h3 className="text-xl font-semibold">{feature.title}</h3>
            <p className="text-text-secondary">{feature.description}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

### 3. Formulario de Contacto

```tsx
import { useState } from 'react';
import { Card, Input, Button, useToast, ToastContainer } from './components';
import { MailIcon, UserIcon } from './icons';

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const toast = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('¡Mensaje enviado con éxito!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Card variant="elevated" padding="lg" className="max-w-md mx-auto">
        <h2 className="text-3xl font-display font-bold text-gradient mb-6">
          Contáctanos
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            label="Nombre"
            placeholder="Tu nombre"
            leftIcon={<UserIcon size={20} />}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          
          <Input
            type="email"
            label="Email"
            placeholder="tu@email.com"
            leftIcon={<MailIcon size={20} />}
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Mensaje
            </label>
            <textarea
              className="w-full px-4 py-3 bg-surface-elevated border border-white/10 rounded-lg text-text placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
              placeholder="Tu mensaje..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
            />
          </div>
          
          <Button type="submit" variant="primary" fullWidth size="lg">
            Enviar Mensaje
          </Button>
        </form>
      </Card>
      
      <ToastContainer toasts={toast.toasts} onClose={toast.removeToast} />
    </>
  );
}
```

### 4. Modal de Confirmación

```tsx
import { useState } from 'react';
import { Modal, Button } from './components';

function DeleteConfirmationModal() {
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = () => {
    // Lógica de eliminación
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="error" onClick={() => setIsOpen(true)}>
        Eliminar Item
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirmar Eliminación"
        size="sm"
      >
        <div className="space-y-6">
          <p className="text-text-secondary">
            ¿Estás seguro de que deseas eliminar este elemento? 
            Esta acción no se puede deshacer.
          </p>
          
          <div className="flex gap-3 justify-end">
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
            >
              Cancelar
            </Button>
            <Button 
              variant="error" 
              onClick={handleDelete}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
```

### 5. Lista de Productos con Filtros

```tsx
import { useState } from 'react';
import { Card, Select, Badge, Button } from './components';
import { FilterIcon } from './icons';

function ProductList() {
  const [category, setCategory] = useState('all');
  
  const categories = [
    { value: 'all', label: 'Todas' },
    { value: 'electronics', label: 'Electrónica' },
    { value: 'clothing', label: 'Ropa' },
  ];

  const products = [
    { id: 1, name: 'Producto 1', category: 'electronics', price: 999 },
    { id: 2, name: 'Producto 2', category: 'clothing', price: 499 },
  ];

  const filtered = category === 'all' 
    ? products 
    : products.filter(p => p.category === category);

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <Card variant="glass" padding="md">
        <div className="flex items-center gap-4">
          <FilterIcon size={20} />
          <Select
            options={categories}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            size="md"
          />
        </div>
      </Card>

      {/* Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(product => (
          <Card key={product.id} variant="elevated" hover>
            <div className="space-y-4">
              <Badge variant="primary">{product.category}</Badge>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gradient">
                  ${product.price}
                </span>
                <Button variant="primary" size="sm">
                  Comprar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

### 6. Barra de Búsqueda

```tsx
import { useState } from 'react';
import { Input, Card } from './components';
import { SearchIcon } from './icons';

function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);

  const handleSearch = (value: string) => {
    setQuery(value);
    // Simular búsqueda
    if (value.length > 2) {
      setResults(['Resultado 1', 'Resultado 2', 'Resultado 3']);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <Input
        type="search"
        placeholder="Buscar productos, categorías..."
        leftIcon={<SearchIcon size={20} />}
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        size="lg"
        fullWidth
      />

      {results.length > 0 && (
        <Card 
          variant="elevated" 
          padding="none" 
          className="absolute top-full mt-2 w-full z-50"
        >
          {results.map((result, index) => (
            <button
              key={index}
              className="w-full px-4 py-3 text-left hover:bg-white/5 transition-colors first:rounded-t-xl last:rounded-b-xl"
            >
              {result}
            </button>
          ))}
        </Card>
      )}
    </div>
  );
}
```

### 7. Navegación con Tabs

```tsx
import { useState } from 'react';
import { Card, Button } from './components';

function TabsExample() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Resumen' },
    { id: 'features', label: 'Características' },
    { id: 'pricing', label: 'Precios' },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Headers */}
      <div className="flex gap-2 glass-strong rounded-xl p-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 px-6 py-3 rounded-lg font-medium transition-all
              ${activeTab === tab.id 
                ? 'bg-primary text-white shadow-lg' 
                : 'text-text-secondary hover:bg-white/5'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <Card variant="glass" padding="lg">
        {activeTab === 'overview' && (
          <div>Contenido de Resumen</div>
        )}
        {activeTab === 'features' && (
          <div>Contenido de Características</div>
        )}
        {activeTab === 'pricing' && (
          <div>Contenido de Precios</div>
        )}
      </Card>
    </div>
  );
}
```

### 8. Contador con Controles

```tsx
import { useState } from 'react';
import { Button } from './components';
import { PlusIcon, MinusIcon } from './icons';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-4 glass-strong rounded-xl p-6 max-w-xs">
      <Button
        variant="outline"
        size="md"
        onClick={() => setCount(Math.max(0, count - 1))}
        disabled={count === 0}
      >
        <MinusIcon size={20} />
      </Button>
      
      <span className="text-3xl font-bold text-gradient min-w-[60px] text-center">
        {count}
      </span>
      
      <Button
        variant="outline"
        size="md"
        onClick={() => setCount(count + 1)}
      >
        <PlusIcon size={20} />
      </Button>
    </div>
  );
}
```

### 9. Lista con Loading State

```tsx
import { useState, useEffect } from 'react';
import { Card, Badge } from './components';

function ProductListWithLoading() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simular carga
    setTimeout(() => {
      setProducts([
        { id: 1, name: 'Producto 1' },
        { id: 2, name: 'Producto 2' },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <Card key={i} variant="glass" className="animate-pulse">
            <div className="h-48 bg-white/5 rounded-lg mb-4" />
            <div className="h-4 bg-white/5 rounded mb-2" />
            <div className="h-4 bg-white/5 rounded w-2/3" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map(product => (
        <Card key={product.id} variant="glass">
          <h3>{product.name}</h3>
        </Card>
      ))}
    </div>
  );
}
```

### 10. Dashboard Stats

```tsx
import { Card } from './components';

function DashboardStats() {
  const stats = [
    { label: 'Ventas Totales', value: '$125,430', change: '+12%', trend: 'up' },
    { label: 'Clientes', value: '1,234', change: '+5%', trend: 'up' },
    { label: 'Productos', value: '567', change: '-2%', trend: 'down' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} variant="elevated" hover>
          <div className="space-y-2">
            <p className="text-sm text-text-tertiary">{stat.label}</p>
            <p className="text-3xl font-bold text-gradient">{stat.value}</p>
            <p className={`text-sm ${
              stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
            }`}>
              {stat.change} vs último mes
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

## 🎨 Patrones de Animación

### Entrada Escalonada

```tsx
<div className="grid grid-cols-3 gap-6">
  {items.map((item, index) => (
    <Card
      key={item.id}
      className="animate-scale-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {item.content}
    </Card>
  ))}
</div>
```

### Hover con Transformación

```tsx
<Card hover className="group">
  <img 
    src="..." 
    className="group-hover:scale-110 transition-transform duration-500"
  />
</Card>
```

## 🔥 Tips Avanzados

### Custom Hook para Forms

```tsx
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  
  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  };
  
  const reset = () => setValues(initialValues);
  
  return { values, handleChange, reset };
}
```

### Composición de Componentes

```tsx
// ProductCard.tsx
export function ProductCard({ children, ...props }) {
  return <Card variant="elevated" {...props}>{children}</Card>;
}

ProductCard.Image = ({ src, alt }) => (
  <img src={src} alt={alt} className="w-full h-48 object-cover" />
);

ProductCard.Content = ({ children }) => (
  <div className="p-6 space-y-4">{children}</div>
);

// Uso
<ProductCard>
  <ProductCard.Image src="..." alt="..." />
  <ProductCard.Content>
    <h3>Título</h3>
    <p>Descripción</p>
  </ProductCard.Content>
</ProductCard>
```

---

**Tip**: Combina estos ejemplos y adáptalos a tus necesidades específicas!
