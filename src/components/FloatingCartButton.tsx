import { Link } from 'react-router-dom';
import { CartIcon } from '../icons';
import { UseCartReturn } from '../types';

interface FloatingCartButtonProps {
  cart: UseCartReturn;
}

export function FloatingCartButton({ cart }: FloatingCartButtonProps) {
  return (
    <Link to="/carrito">
      <button
        aria-label="Ver carrito"
        style={{ 
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 2147483647,
          backgroundColor: '#D4AF37',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '3px solid white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(212, 175, 55, 0.7)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          padding: '0'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 30px rgba(212, 175, 55, 0.9)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 175, 55, 0.7)';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
          <CartIcon size={32} className="text-white" />
        </div>
      </button>
      
      {cart.cart.itemCount > 0 && (
        <span style={{
          position: 'fixed',
          bottom: '76px',
          left: '16px',
          backgroundColor: '#D32F2F',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold',
          borderRadius: '50%',
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid white',
          zIndex: 2147483647,
          pointerEvents: 'none'
        }}>
          {cart.cart.itemCount}
        </span>
      )}
    </Link>
  );
}
