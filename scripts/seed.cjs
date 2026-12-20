/* global __dirname */
// Development seed: Firebase's client SDK applies the project's normal security rules.
const fs = require("node:fs");
const path = require("node:path");
const { initializeApp, deleteApp } = require("firebase/app");
const {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} = require("firebase/auth");
const { getFirestore, doc, setDoc } = require("firebase/firestore");

const root = path.resolve(__dirname, "..");
const envPath = path.join(root, ".env");
if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
        const match = line.match(
            /^\s*(EXPO_PUBLIC_FIREBASE_[A-Z_]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,#]*))/
        );
        if (match && process.env[match[1]] === undefined)
            process.env[match[1]] = match[2] ?? match[3] ?? match[4];
    }
}
const config = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};
if (!config.apiKey || !config.projectId || !config.appId) {
    throw new Error("Set the Firebase web configuration in .env before seeding.");
}
if (process.argv[2] !== config.projectId) {
    throw new Error(
        `Pass the target Firebase project ID to confirm: npm run seed -- ${config.projectId}`
    );
}
const cats = [
    {
        name: "Luna",
        birthDate: "2021-04-12",
        isIndoor: true,
        description: "A curious cat who loves sunny windows.",
        origin: "Domestic shorthair",
        location: "Sofia",
        image: "38c8f58816302189.jpg",
    },
    {
        name: "Milo",
        birthDate: "2020-09-05",
        isIndoor: true,
        description: "A friendly companion with a playful side.",
        origin: "Domestic shorthair",
        location: "Plovdiv",
        image: "394d6ca136f9749d.jpg",
    },
    {
        name: "Bella",
        birthDate: "2022-02-18",
        isIndoor: false,
        description: "An adventurous cat who enjoys exploring.",
        origin: "Domestic shorthair",
        location: "Varna",
        image: "adf7fe083e8d619e.jpg",
    },
    {
        name: "Simba",
        birthDate: "2019-11-23",
        isIndoor: true,
        description: "A relaxed cat who loves a good nap.",
        origin: "Domestic shorthair",
        location: "Burgas",
        image: "cb84b31149c9d72d.jpg",
    },
];
// Additional cats are assigned unevenly: 6, 5, 4, and 2 per account.
const extraCats = [
    [1, "Oliver", "pexels-724211268-34345889.jpg"],
    [1, "Cleo", "pexels-francesco-ungaro-7211205.jpg"],
    [1, "Leo", "pexels-gabrieluizramos-16476075.jpg"],
    [1, "Nala", "pexels-hauxte-33212065.jpg"],
    [1, "Oscar", "pexels-idilcelikler-37667519.jpg"],
    [2, "Mia", "pexels-ivett-39040811.jpg"],
    [2, "Charlie", "pexels-kayla-dahl-maclean-2148236042-30239303.jpg"],
    [2, "Poppy", "pexels-konrads-photo-40726788.jpg"],
    [2, "Max", "pexels-mati-4734723.jpg"],
    [3, "Daisy", "pexels-matreding-11238585.jpg"],
    [3, "Toby", "pexels-rdne-7516115.jpg"],
    [3, "Lily", "pexels-sefa-demirtas-2152709769-32557420.jpg"],
    [4, "Felix", "pexels-serkan-dinc-522587596-38728868.jpg"],
];
const password = "123456";
async function main() {
    const app = initializeApp(config);
    const auth = getAuth(app);
    const db = getFirestore(app);
    try {
        for (const [index, { image, ...cat }] of cats.entries()) {
            const email = `test${index + 1}@test.com`;
            let user;
            try {
                ({ user } = await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                ));
            } catch (error) {
                if (error.code !== "auth/email-already-in-use") throw error;
                ({ user } = await signInWithEmailAndPassword(auth, email, password));
            }
            const ownedCats = [
                { ...cat, image, id: `seed-test${index + 1}` },
                ...extraCats.filter(([owner]) => owner === index + 1).map(([, name, image]) => ({
                    name,
                    image,
                    id: `seed-test${index + 1}-${name.toLowerCase()}`,
                    birthDate: "2021-06-15",
                    isIndoor: true,
                    description: "A much-loved member of the family.",
                    origin: "Domestic shorthair",
                    location: cat.location,
                })),
            ];
            for (const { id, image: imageFile, ...catData } of ownedCats) {
                const photoUrl = `data:image/jpeg;base64,${fs
                    .readFileSync(path.join(root, "scripts", "seed-images", imageFile))
                    .toString("base64")}`;
                if (photoUrl.length > 900000)
                    throw new Error(`${imageFile} exceeds the app's photo size limit.`);
                await setDoc(doc(db, "cats", id), { ...catData, ownerId: user.uid, photoUrl });
            }
            console.log(`Seeded ${email}: ${ownedCats.length} cats`);
            await signOut(auth);
        }
    } finally {
        await deleteApp(app);
    }
}
main().catch((error) => {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
});
