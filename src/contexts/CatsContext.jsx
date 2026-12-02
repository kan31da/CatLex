import { createContext, useCallback, useContext, useState, } from "react";

import { createCat, getCats, updateCat, deleteCat, } from "../services/myCatsService";

import { useAuth } from "./AuthContext";

const CatsContext = createContext(null);

export function CatsProvider({ children }) {
    const { user } = useAuth();
    const [cats, setCats] = useState([]);

    const loadCats = useCallback(async () => {
        if (!user) {
            return;
        }

        const data = await getCats(user.uid);
        setCats(data);
    }, [user]);

    const addCat = async (cat) => {
        if (!user) {
            throw new Error("You must be signed in to add a cat");
        }

        const newCat = {
            ...cat,
            ownerId: user.uid,
        };

        const id = await createCat(newCat);
        setCats((current) => [...current, { ...newCat, id }]);
    };

    const editCat = async (catId, cat) => {
        await updateCat(catId, cat);

        setCats((current) =>
            current.map((item) =>
                item.id === catId ? { ...item, ...cat } : item
            )
        );
    };

    const removeCat = async (catId) => {
        await deleteCat(catId);

        setCats((current) =>
            current.filter((item) => item.id !== catId)
        );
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