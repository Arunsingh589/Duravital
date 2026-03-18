import { create } from 'zustand';

const useStore = create((set, get) => ({
  // Cart state
  cart: [],
  cartOpen: false,

  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ cart: [...cart, { ...product, quantity: 1 }] });
    }
  },

  removeFromCart: (id) => {
    set({ cart: get().cart.filter((item) => item.id !== id) });
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      set({ cart: get().cart.filter((item) => item.id !== id) });
      return;
    }
    set({
      cart: get().cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),

  toggleCart: () => set({ cartOpen: !get().cartOpen }),

  cartCount: () => get().cart.reduce((total, item) => total + item.quantity, 0),

  cartTotal: () =>
    get().cart.reduce((total, item) => total + item.price * item.quantity, 0),

  // UI state
  navScrolled: false,
  setNavScrolled: (value) => set({ navScrolled: value }),
}));

export default useStore;
