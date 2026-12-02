import { collection, addDoc, getDocs, query, where, doc, updateDoc, getDoc, deleteDoc, } from "firebase/firestore";

import { db } from "../firebase/config";

export async function createCat(cat) {
    const docRef = await addDoc(collection(db, "cats"), cat);
    return docRef.id;
}

export async function getCats(ownerId) {
    const q = query(
        collection(db, "cats"),
        where("ownerId", "==", ownerId)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

export async function updateCat(catId, updatedData) {
    const catRef = doc(db, "cats", catId);
    await updateDoc(catRef, updatedData);
}

export async function getCat(catId) {
    const snapshot = await getDoc(doc(db, "cats", catId));

    if (!snapshot.exists()) {
        throw new Error("Cat not found");
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    };
}

export async function deleteCat(catId) {
    await deleteDoc(doc(db, "cats", catId));
}