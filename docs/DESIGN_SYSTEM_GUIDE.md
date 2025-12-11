# Guía de Uso del Design System

## 📚 Introducción

Este design system está diseñado para proporcionar una experiencia de usuario premium y consistente en toda la aplicación. Está inspirado en el diseño de Apple con efectos glassmorphism, animaciones suaves y una paleta de colores elegante.

## 🎨 Principios de Diseño

### 1. Consistencia
Todos los componentes siguen un lenguaje de diseño coherente con:
- Espaciado consistente
- Tipografía armoniosa
- Paleta de colores unificada
- Animaciones predecibles

### 2. Claridad
- Jerarquía visual clara
- Estados de interacción obvios
- Feedback inmediato al usuario

### 3. Elegancia
- Efectos glassmorphism sutiles
- Gradientes refinados
- Transiciones suaves

## 🔧 Configuración Inicial

### Importar el tema
```tsx
import './design-system/theme.css';
```

### Importar componentes
```tsx
import { Button, Card, Input, Badge } from './components';
```

### Importar iconos
```tsx
import { HomeIcon, CartIcon, SearchIcon } from './icons';
```

## 📦 Guía de Componentes

### Button

El componente Button es versátil y admite múltiples configuraciones:

#### Variantes

```tsx
// Primary - Acción principal
<Button variant="primary">Comprar Ahora</Button>

// Secondary - Acción secundaria con color de acento
<Button variant="secondary">Ver Más</Button>

// Outline - Acción terciaria con borde
<Button variant="outline">Cancelar</Button>

// Ghost - Acción sutil sin fondo
<Button variant="ghost">Editar</Button>
```

#### Tamaños

```tsx
<Button size="sm">Pequeño</Button>
<Button size="md">Mediano</Button>
<Button size="lg">Grande</Button>
```

#### Con Iconos

```tsx
<Button 
  variant="primary" 
  leftIcon={<CartIcon size={20} />}
>
  Agregar al Carrito
</Button>

<Button 
  variant="outline" 
  rightIcon={<ArrowRightIcon size={20} />}
>
  Continuar
</Button>
```

#### Ancho Completo

```tsx
<Button variant="primary" fullWidth>
  Iniciar Sesión
</Button>
```

### Card

Contenedor flexible con efectos visuales:

```tsx
// Card básico
<Card variant="default">
  Contenido
</Card>

// Card con efecto glass
<Card variant="glass">
  Contenido semitransparente
</Card>

// Card elevado con sombra fuerte
<Card variant="elevated">
  Contenido destacado
</Card>

// Card con hover effect
<Card variant="glass" hover>
  Card interactivo
</Card>

// Card sin padding
<Card padding="none">
  <img src="..." />
</Card>
```

### Input

Campo de entrada con múltiples opciones:

```tsx
// Input básico
<Input 
  type="text"
  placeholder="Nombre"
  label="Tu Nombre"
/>

// Input con icono izquierdo
<Input
  type="search"
  placeholder="Buscar..."
  leftIcon={<SearchIcon size={20} />}
/>

// Input con icono derecho
<Input
  type="password"
  placeholder="Contraseña"
  rightIcon={<LockIcon size={20} />}
/>

// Input con error
<Input
  type="email"
  placeholder="email@ejemplo.com"
  label="Email"
  error="Email inválido"
/>

// Input con texto de ayuda
<Input
  type="text"
  label="Username"
  helperText="Mínimo 4 caracteres"
/>
```

### Badge

Insignias para destacar información:

```tsx
// Variantes de colores
<Badge variant="primary">Primario</Badge>
<Badge variant="secondary">Secundario</Badge>
<Badge variant="success">Éxito</Badge>
<Badge variant="warning">Advertencia</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="accent">Acento</Badge>

// Tamaños
<Badge size="sm">Pequeño</Badge>
<Badge size="md">Mediano</Badge>
<Badge size="lg">Grande</Badge>
```

### Modal

Modal con overlay y animaciones:

```tsx
const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Título del Modal"
  size="md"
>
  <p>Contenido del modal</p>
  <div className="mt-4 flex gap-3">
    <Button variant="primary">Confirmar</Button>
    <Button variant="outline" onClick={() => setIsOpen(false)}>
      Cancelar
    </Button>
  </div>
</Modal>

// Tamaños disponibles: 'sm', 'md', 'lg', 'xl', 'full'
```

### Select

Selector dropdown personalizado:

```tsx
const options = [
  { value: '1', label: 'Opción 1' },
  { value: '2', label: 'Opción 2' },
  { value: '3', label: 'Opción 3', disabled: true },
];

<Select
  options={options}
  label="Selecciona una opción"
  value={selected}
  onChange={(e) => setSelected(e.target.value)}
  helperText="Texto de ayuda"
/>
```

### Toast

Sistema de notificaciones:

```tsx
import { useToast, ToastContainer } from './components';

function MyComponent() {
  const toast = useToast();
  
  const handleSuccess = () => {
    toast.success('¡Operación exitosa!');
  };
  
  const handleError = () => {
    toast.error('Error al procesar la solicitud');
  };
  
  const handleWarning = () => {
    toast.warning('Ten cuidado con esto');
  };
  
  const handleInfo = () => {
    toast.info('Información importante', 3000); // duración personalizada
  };
  
  return (
    <>
      <Button onClick={handleSuccess}>Mostrar Toast</Button>
      <ToastContainer toasts={toast.toasts} onClose={toast.removeToast} />
    </>
  );
}
```

## 🎨 Utilidades CSS

### Efectos Glass

```tsx
<div className="glass">
  Efecto glass suave
</div>

<div className="glass-strong">
  Efecto glass fuerte
</div>
```

### Gradiente de Texto

```tsx
<h1 className="text-gradient">
  Título con Gradiente
</h1>
```

### Animaciones

```tsx
<div className="animate-fade-in">
  Aparece con fade
</div>

<div className="animate-scale-in">
  Aparece con escala
</div>

<div className="animate-slide-in">
  Aparece con deslizamiento
</div>
```

### Transiciones Suaves

```tsx
<button className="smooth-hover">
  Botón con hover suave
</button>
```

## 🎯 Patrones Comunes

### Hero Section

```tsx
<section className="pt-32 pb-20 px-4">
  <Container>
    <div className="text-center max-w-4xl mx-auto space-y-8">
      <Badge variant="outline" size="md">
        Nueva Colección 2025
      </Badge>
      
      <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient">
        Título Principal
      </h1>
      
      <p className="text-xl text-text-secondary">
        Descripción del contenido
      </p>
      
      <div className="flex gap-4 justify-center">
        <Button variant="primary" size="lg">
          Acción Principal
        </Button>
        <Button variant="outline" size="lg">
          Acción Secundaria
        </Button>
      </div>
    </div>
  </Container>
</section>
```

### Grid de Productos

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {products.map((product) => (
    <Card key={product.id} variant="elevated" padding="none" hover>
      <img src={product.image} alt={product.name} />
      <div className="p-6">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="text-text-secondary">{product.description}</p>
        <Button variant="primary" fullWidth>
          Ver Detalles
        </Button>
      </div>
    </Card>
  ))}
</div>
```

### Formulario

```tsx
<Card variant="glass" padding="lg">
  <form onSubmit={handleSubmit} className="space-y-4">
    <Input
      type="text"
      label="Nombre Completo"
      placeholder="John Doe"
      required
    />
    
    <Input
      type="email"
      label="Email"
      placeholder="email@ejemplo.com"
      required
    />
    
    <Select
      options={countries}
      label="País"
      required
    />
    
    <Button type="submit" variant="primary" fullWidth>
      Enviar
    </Button>
  </form>
</Card>
```

## 🎨 Paleta de Colores

### Uso en Tailwind

```tsx
// Colores primarios
<div className="bg-primary text-white">Primary</div>
<div className="bg-primary-hover">Primary Hover</div>

// Colores de acento
<div className="bg-accent text-neutral-950">Accent</div>
<div className="bg-accent-hover">Accent Hover</div>

// Superficies
<div className="bg-surface">Surface</div>
<div className="bg-surface-elevated">Surface Elevated</div>

// Texto
<div className="text-text">Texto Principal</div>
<div className="text-text-secondary">Texto Secundario</div>
<div className="text-text-tertiary">Texto Terciario</div>
```

## 📱 Diseño Responsivo

Todos los componentes son responsivos por defecto. Usa las utilidades de Tailwind:

```tsx
<div className="
  text-sm md:text-base lg:text-lg
  p-4 md:p-6 lg:p-8
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
">
  Contenido Responsivo
</div>
```

## ✨ Mejores Prácticas

### 1. Consistencia en Spacing
Usa el sistema de espaciado definido:
```tsx
<div className="space-y-4">   // Consistente
<div className="space-y-6">   // Consistente
<div className="space-y-17">  // ❌ Evitar valores arbitrarios
```

### 2. Jerarquía Visual
```tsx
// ✅ Buena jerarquía
<h1 className="text-5xl font-bold">Título</h1>
<h2 className="text-3xl font-semibold">Subtítulo</h2>
<p className="text-base text-text-secondary">Descripción</p>

// ❌ Evitar
<h1 className="text-base">Título</h1>
<p className="text-5xl">Descripción</p>
```

### 3. Uso de Variantes
```tsx
// ✅ Correcto
<Button variant="primary">Acción Principal</Button>
<Button variant="outline">Acción Secundaria</Button>

// ❌ Evitar múltiples acciones primarias juntas
<Button variant="primary">Acción 1</Button>
<Button variant="primary">Acción 2</Button>
```

### 4. Feedback al Usuario
Siempre proporciona feedback inmediato:
```tsx
const handleAction = async () => {
  toast.info('Procesando...');
  try {
    await someAction();
    toast.success('¡Éxito!');
  } catch (error) {
    toast.error('Ocurrió un error');
  }
};
```

## 🚀 Extensión del Sistema

### Crear Nuevos Componentes

```tsx
import React from 'react';

interface MyComponentProps {
  children: React.ReactNode;
  variant?: 'default' | 'custom';
}

export const MyComponent: React.FC<MyComponentProps> = ({
  children,
  variant = 'default',
}) => {
  const variantStyles = {
    default: 'bg-surface',
    custom: 'glass',
  };
  
  return (
    <div className={`rounded-xl p-6 ${variantStyles[variant]}`}>
      {children}
    </div>
  );
};
```

### Agregar Nuevos Tokens

En `theme.css`:
```css
:root {
  --color-custom: #your-color;
}
```

En `tailwind.config.js`:
```js
colors: {
  custom: 'var(--color-custom)',
}
```

## 📚 Recursos Adicionales

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

¿Tienes preguntas? Revisa el código fuente de los componentes para ver implementaciones detalladas.
