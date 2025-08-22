import { create } from "zustand";
import { db } from "../Service/FirebaseConfig";
import {
  collection,
  addDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

export const useStore = create((set, get) => ({
  show: false,
  name: "",
  email: "",
  edit: null,
  users: [],

  setName: (name) => set({ name }),
  setEmail: (email) => set({ email }),

  // ✅ fetch users (only non-deleted ones for UI)
  fetchUsers: async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const users = snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((u) => !u.deleted); // Hide deleted
    set({ users });
  },

  // ✅ add or update user
  addUsers: async () => {
    const name = get().name.trim();
    const email = get().email.trim();
    if (!name || !email) return;

    if (get().edit !== null) {
      // Update existing
      const user = get().users[get().edit];
      if (user?.id) {
        await updateDoc(doc(db, "users", user.id), { name, email });
      }
    } else {
      // Add new
      await addDoc(collection(db, "users"), {
        name,
        email,
        deleted: false,
      });
    }

    await get().fetchUsers();
    set({ name: "", email: "", edit: null, show: false });
  },

  // ✅ prepare edit (opens modal with values)
  editUsers: (index) => {
    const user = get().users[index];
    if (!user) return;
    set({ name: user.name, email: user.email, edit: index, show: true });
  },

  // ✅ soft delete: mark as deleted in Firestore but remove from UI
  deleteUsers: async (index) => {
    const user = get().users[index];
    if (!user?.id) return;

    await updateDoc(doc(db, "users", user.id), { deleted: true });
    // refresh users (this will filter out deleted)
    await get().fetchUsers();
  },

  clearAllUsers: () =>
    set({
      name: "",
      email: "",
      edit: null,
      users: [],
    }),

  showButton: () => set({ show: !get().show }),
}));
