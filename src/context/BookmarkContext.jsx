import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const BookmarkContext = createContext();

function BookmarkProvider({ children }) {
    const [bookmarks, setBookmarks] = useLocalStorage("bookmarks", []);

    const addBookmark = (id) => {
        setBookmarks((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };

    const removeBookmark = (id) => {
        setBookmarks((prev) =>
            prev.filter((bookmarkId) => bookmarkId !== id)
        );
    };

    return (
        <BookmarkContext.Provider
            value={{ bookmarks, addBookmark, removeBookmark }}
        >
            {children}
        </BookmarkContext.Provider>
    );
}

function useBookmarks() {
    const context = useContext(BookmarkContext);

    if (!context) {
        throw new Error("useBookmarks must be used within a BookmarkProvider");
    }

    return context;
}

export { BookmarkProvider, useBookmarks };
export default BookmarkContext;