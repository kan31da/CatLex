import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where, } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes, } from "firebase/storage";

import { db, storage } from "../firebase/config";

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

    return snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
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

export async function getCommunityCats() {
    const snapshot = await getDocs(collection(db, "cats"));

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
    }));
}

export async function getFavoriteIds(userId) {
    const snapshot = await getDocs(
        collection(db, "users", userId, "favorites")
    );

    return snapshot.docs.map((item) => item.id);
}

export async function setFavorite(userId, cat, favorite) {
    if (cat.ownerId === userId) {
        throw new Error("You cannot favorite your own cat.");
    }

    const favoriteRef = doc(
        db,
        "users",
        userId,
        "favorites",
        cat.id
    );

    if (favorite) {
        await setDoc(favoriteRef, { catId: cat.id });
    } else {
        await deleteDoc(favoriteRef);
    }
}

export async function uploadCatPhoto(asset) {
    let blob;

    if (asset.file) {
        blob = asset.file;
    } else {
        const response = await fetch(asset.uri);

        if (!response.ok) {
            throw new Error("Could not read the selected photo.");
        }

        blob = await response.blob();
    }

    const fileName = `cats/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}`;

    const storageRef = ref(storage, fileName);

    await uploadBytes(storageRef, blob, {
        contentType:
            asset.mimeType || blob.type || "application/octet-stream",
    });

    return getDownloadURL(storageRef);
}

export function photoErrorMessage(error) {
    const code =
        typeof error === "object" && error !== null && "code" in error
            ? String(error.code)
            : "";

    if (code === "storage/unauthorized") {
        return "Photo upload was denied. Check Firebase Storage rules for your signed-in account.";
    }

    if (code === "storage/bucket-not-found") {
        return "Firebase Storage bucket not found. Check the app's storage bucket configuration.";
    }

    if (code === "storage/retry-limit-exceeded") {
        return "Photo upload timed out. Check your connection and Firebase Storage configuration, then try again.";
    }

    return error instanceof Error
        ? error.message
        : "Could not save your cat. Please try again.";
}