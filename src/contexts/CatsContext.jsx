import { createContext, useContext, useState } from "react";

import { createCat, getCats, updateCat, deleteCat, } from "../services/myCatsService";

import { useAuth } from "./AuthContext";

const CatsContext = createContext(null);

export function CatsProvider({ children }) {
    const { user } = useAuth();
    const [cats, setCats] = useState([]);

    const loadCats = async () => {
        if (!user) {
            setCats([]);
            return;
        }

        const data = await getCats(user.uid);
        setCats(data);
    };

    const addCat = async (cat) => {
        if (!user) return;

        await createCat({
            ...cat,
            ownerId: user.uid,
        });

        await loadCats();
    };

    const editCat = async (catId, cat) => {
        await updateCat(catId, cat);
        await loadCats();
    };

    const removeCat = async (catId) => {
        await deleteCat(catId);
        await loadCats();
    };

    return (
        <CatsContext.Provider
            value={{
                cats,
                loadCats,
                addCat,
                editCat,
                removeCat,
            }}
        >
            {children}
        </CatsContext.Provider>
    );
}

export function useCats() {
    const context = useContext(CatsContext);

    if (!context) {
        throw new Error("useCats must be used inside CatsProvider");
    }

    return context;
}