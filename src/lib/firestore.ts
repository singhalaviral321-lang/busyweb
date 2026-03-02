import { db } from "./firebase";
import {
    doc,
    getDoc,
    setDoc,
    collection,
    onSnapshot,
    query,
    where,
    updateDoc,
    arrayUnion,
    arrayRemove,
    Firestore
} from "firebase/firestore";

export interface UserDoc {
    phone: string;
    subscriptionTier: "free" | "pro";
    aiPromptsUsedToday: number;
    lastSyncStatus: "synced" | "pending_batch";
}

export interface UserProfile {
    businessName: string;
    address: string;
    themeColor: string;
    aboutUs: string;
}

export interface InventoryItem {
    id: string;
    itemName: string;
    originalPrice: number;
    discountedPrice: number;
    category: string;
    status: "available" | "check_stock";
}

// User Document Operations
export const initializeUser = async (uid: string, phone: string) => {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        const newUser: UserDoc = {
            phone,
            subscriptionTier: "free",
            aiPromptsUsedToday: 0,
            lastSyncStatus: "pending_batch",
        };
        await setDoc(userRef, newUser);
        return newUser;
    }
    return userSnap.data() as UserDoc;
};

export const getUserDoc = async (uid: string) => {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    return userSnap.exists() ? (userSnap.data() as UserDoc) : null;
};

export const updateUserStats = async (uid: string, data: Partial<UserDoc>) => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, data);
};

// Shop Data Operations (Sub-collections)
export const getShopProfile = async (uid: string) => {
    const profileRef = doc(db, "users", uid, "shop_data", "profile");
    const profileSnap = await getDoc(profileRef);
    return profileSnap.exists() ? (profileSnap.data() as UserProfile) : null;
};

export const updateShopProfile = async (uid: string, profile: UserProfile) => {
    const profileRef = doc(db, "users", uid, "shop_data", "profile");
    await setDoc(profileRef, profile, { merge: true });
};

export const getInventory = async (uid: string) => {
    const invRef = doc(db, "users", uid, "shop_data", "inventory");
    const invSnap = await getDoc(invRef);
    return invSnap.exists() ? (invSnap.data().inventory as InventoryItem[]) : [];
};

export const updateInventory = async (uid: string, inventory: InventoryItem[]) => {
    const invRef = doc(db, "users", uid, "shop_data", "inventory");
    await setDoc(invRef, { inventory }, { merge: true });
};

// System AI Dictionary Operations (Self-Learning Loop)
export const getAiDictionary = async () => {
    const dictRef = doc(db, "system_data", "ai_dictionary");
    const dictSnap = await getDoc(dictRef);
    return dictSnap.exists() ? dictSnap.data() as Record<string, string> : {};
};

export const updateAiDictionary = async (itemMappings: Record<string, string>) => {
    const dictRef = doc(db, "system_data", "ai_dictionary");
    await setDoc(dictRef, itemMappings, { merge: true });
};
