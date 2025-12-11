# El Becerro Premium - Carnicería de Excelencia

Catálogo web premium para carnicería, construido con React, TypeScript, Tailwind CSS y Vite. Sistema de diseño elegante con paleta de colores inspirada en carnes premium.

## 🎨 Características

- **Tema Carnicería**: Paleta de colores inspirada en carnes premium (rojo vino, rojo carne)
- **Secciones Full Height**: Cada sección ocupa el 100% de la altura de la pantalla
- **Espaciado Generoso**: Mayor separación entre componentes para mejor legibilidad
- **Design System Completo**: Componentes reutilizables adaptados al tema
- **Estilo Premium**: Efectos glassmorphism con fondo personalizado
- **TypeScript**: Tipado completo para mayor seguridad
- **Responsive**: Diseño adaptable a todos los dispositivos
- **Animaciones**: Transiciones suaves y profesionales

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Construcción

```bash
npm run build
```

### Vista Previa

```bash
npm run preview
```

## 📦 Componentes Disponibles

### Button
Botón versátil con múltiples variantes y tamaños.

**Variantes**: `primary`, `secondary`, `outline`, `ghost`  
**Tamaños**: `sm`, `md`, `lg`

```tsx
<Button variant="primary" size="md">
  Click me
</Button>
```

### Card
Contenedor flexible con efectos de glass y elevación.

**Variantes**: `default`, `glass`, `elevated`  
**Padding**: `none`, `sm`, `md`, `lg`

```tsx
<Card variant="glass" padding="md" hover>
  Contenido
</Card>
```

### Input
Campo de entrada con soporte para iconos y estados.

**Tipos**: `text`, `email`, `password`, `search`, etc.  
**Tamaños**: `sm`, `md`, `lg`

```tsx
<Input
  type="search"
  placeholder="Buscar..."
  leftIcon={<SearchIcon />}
/>
```

### Badge
Insignias para destacar información.

**Variantes**: `primary`, `secondary`, `success`, `warning`, `error`, `info`, `outline`, `accent`  
**Tamaños**: `sm`, `md`, `lg`

```tsx
<Badge variant="success" size="md">
  Nuevo
</Badge>
```

### NavBar
Barra de navegación responsiva con efectos de scroll.

```tsx
<NavBar
  logo={<Logo />}
  items={navItems}
  actions={<Button>Login</Button>}
/>
```

### Container
Contenedor con ancho máximo configurable.

**Anchos**: `sm`, `md`, `lg`, `xl`, `full`

```tsx
<Container maxWidth="lg">
  Contenido
</Container>
```

### Select
Selector dropdown personalizado.

```tsx
<Select
  options={[
    { value: '1', label: 'Opción 1' },
    { value: '2', label: 'Opción 2' }
  ]}
  label="Selecciona una opción"
/>
```

### Modal
Modal con backdrop y animaciones.

**Tamaños**: `sm`, `md`, `lg`, `xl`, `full`

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Título del Modal"
>
  Contenido del modal
</Modal>
```

### Toast
Sistema de notificaciones con hook personalizado.

**Tipos**: `success`, `error`, `warning`, `info`

```tsx
const toast = useToast();

// En tu componente
toast.success('¡Operación exitosa!');
toast.error('Algo salió mal');
```

## 🎨 Sistema de Tokens

### Paleta de Colores

- **Rojo Vino Oscuro** (#8A1E1E): Color principal, acciones primarias
- **Rojo Carne** (#B22121): Color de acento, elementos destacados
- **Gris Suave** (#F3F3F3): Texto secundario
- **Negro Suave** (#222222): Fondos y superficies
- **Blanco** (#FFFFFF): Texto principal

Esta paleta transmite elegancia, calidad premium y está perfectamente adaptada al contexto de una carnicería de alto nivel.

### Tipografía

- **Display**: Cormorant Garamond (Serif premium)
- **Sans**: Inter (Sans-serif moderna)

### Espaciado

Sistema de espaciado consistente: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`

### Border Radius

Bordes redondeados: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`

## 📁 Estructura del Proyecto

```
elbecerro-premium/
├── src/
│   ├── components/       # Componentes React
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Container.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── NavBar.tsx
│   │   ├── Select.tsx
│   │   ├── Toast.tsx
│   │   └── index.ts
│   ├── design-system/    # Tokens y estilos
│   │   ├── theme.css
│   │   └── tokens.ts
│   ├── icons/           # Iconos SVG
│   │   └── index.tsx
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Punto de entrada
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🛠️ Tecnologías

- **React 18**: Biblioteca de interfaz de usuario
- **TypeScript**: Superset tipado de JavaScript
- **Vite**: Build tool rápido y moderno
- **Tailwind CSS**: Framework CSS utility-first
- **PostCSS**: Procesador CSS
- **Autoprefixer**: Plugin PostCSS para prefijos de navegador

## 🎯 Características del Design System

### Glassmorphism
Efectos de vidrio con blur y transparencia controlada:

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}
```

### Gradientes de Texto
Gradientes elegantes para títulos:

```css
.text-gradient {
  background: linear-gradient(135deg, #dc2626 0%, #eab308 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Animaciones
Animaciones suaves y profesionales:

- `fade-in`: Aparición con desvanecimiento
- `scale-in`: Aparición con escalado
- `smooth-hover`: Transiciones suaves en hover

## 📝 Próximas Características

- [ ] Página de productos detallada
- [ ] Carrito de compras funcional
- [ ] Sistema de autenticación
- [ ] Dashboard de usuario
- [ ] Más componentes (Tabs, Accordion, Dropdown, etc.)
- [ ] Modo oscuro/claro
- [ ] Internacionalización (i18n)
- [ ] Tests unitarios

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👥 Autor

**El Becerro Premium Team**

---

⭐️ Si te gusta este proyecto, dale una estrella en GitHub!
