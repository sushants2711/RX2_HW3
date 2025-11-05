const initialState = {
    items: [],
    removedItems: [],
    loading: false,
    error: null
};

export const inventoryReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_ITEMS_REQUEST":
            return {
                ...state,
                loading: true,
                error: null
            };

        case "FETCH_ITEMS_SUCCESS":
            return {
                ...state,
                loading: false,
                items: action.payload
            };

        case "FETCH_REMOVED_ITEMS_SUCCESS":
            return {
                ...state,
                loading: false,
                removedItems: action.payload
            };

        case "FETCH_ITEMS_FAILURE":
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        case "ADD_ITEM_SUCCESS":
            if (action.payload.entryType === "Add to storage") {
                return {
                    ...state,
                    loading: false,
                    items: [...state.items, action.payload]
                }
            } else {
                return {
                    ...state,
                    loading: false,
                    removedItems: [...state.removedItems, action.payload]
                };
            };
        case "ADD_ITEM_FAILURE":
            return {
                ...state,
                loading: false,
                error: action.payload || "Failed to add item"
            };

        default:
            return state
    };
};