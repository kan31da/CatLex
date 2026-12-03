import { collection, addDoc, getDocs, getDocsFromServer, query, where, doc, updateDoc, getDoc, deleteDoc, setDoc, } from "firebase/firestore";
import { Platform } from "react-native";
import * as ImageManipulator from "expo-image-manipulator";

import { db } from "../firebase/config";
import { loadCached } from "../utils/offlineCache";

const CATS_COLLECTION = "cats";
const MAX_IMAGE_WIDTH = 600;
const JPEG_QUALITY = 0.5;
const MAX_BASE64_LENGTH = 900_000;

function mapCatDoc(snapshot) {
    return {
        id: snapshot.id,
        ...snapshot.data(),
    };
}

export async function createCat(cat) {
    const docRef = await addDoc(collection(db, CATS_COLLECTION), cat);
    return docRef.id;
}

export async function getCats(ownerId) {
    return loadCached(`my-cats-v1-${ownerId}`, async () => {
        const q = query(
            collection(db, CATS_COLLECTION),
            where("ownerId", "==", ownerId)
        );
        const snapshot = await getDocsFromServer(q);
        return snapshot.docs.map(mapCatDoc);
    });
}

export async function getCat(catId) {
    const snapshot = await getDoc(doc(db, CATS_COLLECTION, catId));

    if (!snapshot.exists()) {
        throw new Error("Cat not found.");
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    };
}

export async function updateCat(catId, updatedData) {
    await updateDoc(doc(db, CATS_COLLECTION, catId), updatedData);
}

export async function deleteCat(catId) {
    await deleteDoc(doc(db, CATS_COLLECTION, catId));
}

export async function getCommunityCats() {
    return loadCached("community-cats-v1", async () => {
        const snapshot = await getDocsFromServer(collection(db, CATS_COLLECTION));
        return snapshot.docs.map(mapCatDoc);
    });
}

export async function getFavoriteIds(userId) {
    const snapshot = await getDocs(collection(db, "users", userId, "favorites"));
    return snapshot.docs.map((item) => item.id);
}

export async function setFavorite(userId, cat, favorite) {
    if (cat.ownerId === userId) {
        throw new Error("You cannot favorite your own cat.");
    }

    const favoriteRef = doc(db, "users", userId, "favorites", cat.id);
    if (favorite) {
        await setDoc(favoriteRef, { catId: cat.id });
    } else {
        await deleteDoc(favoriteRef);
    }
}

function compressWebImage(
    uri,
    maxWidth = MAX_IMAGE_WIDTH,
    quality = JPEG_QUALITY
) {
    return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            const scale = Math.min(1, maxWidth / img.width);
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);

            const ctx = canvas.getContext("2d");
            if (!ctx) return reject(new Error("Canvas not supported."));

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => reject(new Error("Could not load image on web."));
        img.src = uri;
    });
}

export async function uploadCatPhoto(asset) {
    let dataUri;

    if (Platform.OS === "web") {
        dataUri = await compressWebImage(asset.uri);
    } else {
        const context = ImageManipulator.ImageManipulator.manipulate(asset.uri);
        context.resize({ width: MAX_IMAGE_WIDTH });
        const image = await context.renderAsync();
        const manipulated = await image.saveAsync({
            compress: JPEG_QUALITY,
            format: ImageManipulator.SaveFormat.JPEG,
            base64: true,
        });

        if (!manipulated.base64) {
            throw new Error("Could not encode image to Base64.");
        }
        dataUri = `data:image/jpeg;base64,${manipulated.base64}`;
    }

    if (dataUri.length > MAX_BASE64_LENGTH) {
        throw new Error(
            "Photo is too large for Firestore. Please choose a smaller image."
        );
    }

    return dataUri;
}

export function photoErrorMessage(error) {
    const code =
        typeof error === "object" && error !== null && "code" in error
            ? String(error.code)
            : "";

    if (code === "permission-denied") {
        return "Permission denied. Check your Firestore security rules or sign-in status.";
    }
    if (code === "invalid-argument") {
        return "The cat data or photo is too large to save. Try a smaller image.";
    }
    if (code === "unavailable") {
        return "Network unavailable. Check your connection and try again.";
    }

    return error instanceof Error
        ? error.message
        : "Could not save your cat. Please try again.";
}
