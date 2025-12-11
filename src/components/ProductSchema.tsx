import { useEffect } from 'react';
import { Product } from '../types';

interface ProductSchemaProps {
  product: Product;
}

export function ProductSchema({ product }: ProductSchemaProps) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "description": product.description,
      "image": product.image,
      "offers": {
        "@type": "Offer",
        "price": product.price,
        "priceCurrency": "ARS",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "El Becerro Premium"
        }
      },
      "brand": {
        "@type": "Brand",
        "name": "El Becerro Premium"
      },
      "category": product.category,
      "weight": {
        "@type": "QuantitativeValue",
        "value": product.weight
      }
    });
    
    document.head.appendChild(script);
    
    return () => {
      document.head.removeChild(script);
    };
  }, [product]);

  return null;
}
