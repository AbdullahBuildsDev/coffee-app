import AsyncStorage from "@react-native-async-storage/async-storage";

// ── Session ──────────────────────────────────────────
export const saveSession = async (userId: string) => {
  await AsyncStorage.setItem("user_session", userId);
};

export const getSession = async (): Promise<string | null> => {
  return await AsyncStorage.getItem("user_session");
};

export const clearSession = async () => {
  await AsyncStorage.removeItem("user_session");
};

// ── Cart ─────────────────────────────────────────────
export const saveCart = async (cart: any[]) => {
  await AsyncStorage.setItem("cart", JSON.stringify(cart));
};

export const getCart = async (): Promise<any[]> => {
  const cart = await AsyncStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

export const clearCart = async () => {
  await AsyncStorage.removeItem("cart");
};

// ── Active Order ─────────────────────────────────────
export const saveActiveOrder = async (orderId: string) => {
  await AsyncStorage.setItem("active_order", orderId);
};

export const getActiveOrder = async (): Promise<string | null> => {
  return await AsyncStorage.getItem("active_order");
};

export const clearActiveOrder = async () => {
  await AsyncStorage.removeItem("active_order");
};
