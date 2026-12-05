import Book from "../models/Book.js";

/**
 * Adds a `books` count (number of titles) to each establshment, in a single query
 * @param establishments - establishment deocument
 * @returns plain JSON objects with the extra `books` field
 */
const withBookCount = async (establishments) => {
    const ids = establishments.map((e) => e._id);
    const counts = await Book.aggregate([
        { $match: { establishment: { $in: ids } } },
        { $group: { _id: "establishment", total: { $sum: 1 } } }
    ]);
    const byId = new Map(counts.map((c) => [c._id, c.total]));
    return establishments.map((e) => ({ ...e.toJSON(), books: byId.get(e._id) ?? 0 }));
};

export default withBookCount;
