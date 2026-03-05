import {
    Account,
    Client,
    Databases,
    ID,
    Query,
    Storage,
} from "react-native-appwrite";

// ── Config ──────────────────────────────────────────
export const config = {
  endpoint: "https://fra.cloud.appwrite.io/v1",
  projectId: "69a945dc00195d8480f7",
  databaseId: "69a94b8f002e6f8f081e",
  collections: {
    userprofiles: "userprofiles",
    coffees: "coffees",
    orders: "orders",
    favourites: "favourites",
    promos: "promos",
  },
};

// ── Client ───────────────────────────────────────────
const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// ── Auth Functions ───────────────────────────────────
export const registerUser = async (
  name: string,
  email: string,
  password: string,
  phone: string,
) => {
  const user = await account.create(ID.unique(), email, password, name);
  await account.createEmailPasswordSession(email, password);
  await databases.createDocument(
    config.databaseId,
    config.collections.userprofiles,
    ID.unique(),
    { userId: user.$id, name, phone, address: "", city: "" },
  );
  return user;
};

export const loginUser = async (email: string, password: string) => {
  return await account.createEmailPasswordSession(email, password);
};

export const logoutUser = async () => {
  return await account.deleteSession("current");
};

export const getCurrentUser = async () => {
  return await account.get();
};

export const getUserProfile = async (userId: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.userprofiles,
    [Query.equal("userId", userId)],
  );
  return result.documents[0];
};

export const updateUserProfile = async (documentId: string, data: any) => {
  return await databases.updateDocument(
    config.databaseId,
    config.collections.userprofiles,
    documentId,
    data,
  );
};

// ── Coffee Functions ─────────────────────────────────
export const getCoffees = async (category?: string) => {
  const queries =
    category && category !== "All Coffee"
      ? [Query.equal("category", category)]
      : [];
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.coffees,
    queries,
  );
  return result.documents;
};

export const searchCoffees = async (searchTerm: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.coffees,
    [Query.search("name", searchTerm)],
  );
  return result.documents;
};

export const getCoffeeById = async (id: string) => {
  return await databases.getDocument(
    config.databaseId,
    config.collections.coffees,
    id,
  );
};

// ── Order Functions ──────────────────────────────────
export const createOrder = async (orderData: any) => {
  return await databases.createDocument(
    config.databaseId,
    config.collections.orders,
    ID.unique(),
    orderData,
  );
};

export const getOrderById = async (id: string) => {
  return await databases.getDocument(
    config.databaseId,
    config.collections.orders,
    id,
  );
};

// ── Favourites Functions ─────────────────────────────
export const getFavourites = async (userId: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.favourites,
    [Query.equal("userId", userId)],
  );
  return result.documents;
};

export const addFavourite = async (
  userId: string,
  coffeeId: string,
  coffeeName: string,
  coffeeImage: string,
  coffeePrice: number,
) => {
  return await databases.createDocument(
    config.databaseId,
    config.collections.favourites,
    ID.unique(),
    { userId, coffeeId, coffeeName, coffeeImage, coffeePrice },
  );
};

export const removeFavourite = async (documentId: string) => {
  return await databases.deleteDocument(
    config.databaseId,
    config.collections.favourites,
    documentId,
  );
};

export const checkFavourite = async (userId: string, coffeeId: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.favourites,
    [Query.equal("userId", userId), Query.equal("coffeeId", coffeeId)],
  );
  return result.documents[0] || null;
};

// ── Promos Functions ─────────────────────────────────
export const getPromos = async () => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.promos,
    [Query.equal("isActive", true)],
  );
  return result.documents;
};
