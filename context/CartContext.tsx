import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: string;
  priceNumber: number;
  image: any;
  size: string;
  quantity: number;
  customizationFee: number;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  promoDiscount: number;
}

type CartAction =
    | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'APPLY_PROMO'; payload: { code: string; discount: number } }
  | { type: 'CLEAR_CART' };

const initialState: CartState = {
  items: [],
  promoCode: null,
  promoDiscount: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  console.log("cartReducer called with action:", action.type, "current items:", state.items.length);
  
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) => item.productId === action.payload.productId && item.size === action.payload.size
      );
      
      if (existingItem) {
        const newState = {
          ...state,
          items: state.items.map((item) =>
            item.id === existingItem.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
        console.log("Updated existing item, new quantity:", existingItem.quantity + 1);
        return newState;
      }
      
      const newState = {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
      console.log("Added new item, total items:", newState.items.length);
      return newState;
    }
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    
    case 'APPLY_PROMO':
      return {
        ...state,
        promoCode: action.payload.code,
        promoDiscount: action.payload.discount,
      };
    
    case 'CLEAR_CART':
      return initialState;
    
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  applyPromo: (code: string, discount: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getCustomizationFee: () => number;
  getTax: () => number;
  getTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  
  console.log("CartProvider initialized, current items:", state.items.length);

  const addItem = (item: Omit<CartItem, 'quantity'>) => {
    console.log("CartContext addItem called with:", item);
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const applyPromo = (code: string, discount: number) => {
    dispatch({ type: 'APPLY_PROMO', payload: { code, discount } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getSubtotal = () => {
    return state.items.reduce((total, item) => total + (item.priceNumber * item.quantity), 0);
  };

  const getCustomizationFee = () => {
    return state.items.reduce((total, item) => total + (item.customizationFee * item.quantity), 0);
  };

  const getTax = () => {
    return getSubtotal() * 0.18;
  };

  const getTotal = () => {
    return getSubtotal() + getCustomizationFee() + getTax() - state.promoDiscount;
  };

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        applyPromo,
        clearCart,
        getTotalItems,
        getSubtotal,
        getCustomizationFee,
        getTax,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
