export const addEntry = (data) => async (dispatch) => {
    dispatch({ type: "ADD_ITEM_REQUEST" });
    try {
        const url = "https://inventory-storage-app-backend-student-neog.replit.app/add-to-store";
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        const result = await response.json();

        console.log(result);

        if (result) {
            dispatch({ type: "ADD_ITEM_SUCCESS", payload: result.data });
        } else {
            dispatch({ type: "ADD_ITEM_FAILURE", payload: "Failed to add item" });
        }
    } catch (error) {
        console.error("Error occured While add the item in inventory");
    };
};

export const removeFromStoreage = (data) => async (dispatch) => {
    dispatch({ type: "ADD_ITEM_REQUEST" });
    try {
        const url = "https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store";
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        const result = await response.json();

        // console.log(result);

        if (result.success) {
            dispatch({ type: "ADD_ITEM_SUCCESS", payload: result.data });
        } else {
            dispatch({ type: "ADD_ITEM_FAILURE", payload: "Failed to add item" });
        }
    } catch (error) {
        console.error("Error occured While remove the item from an inventory");
    };
};


export const fetchAllInventoryItems = () => async (dispatch) => {
    dispatch({ type: "FETCH_ITEMS_REQUEST" });
    try {
        const url = "https://inventory-storage-app-backend-student-neog.replit.app/storage-items";
        const response = await fetch(url, {
            method: "GET",
        });
        const result = await response.json();

        if (result) {
            dispatch({ type: "FETCH_ITEMS_SUCCESS", payload: result });
        } else {
            dispatch({ type: "FETCH_ITEMS_FAILURE", payload: result });
        }
    } catch (error) {
        console.error("Error occured while calling an api");
    };
};

export const fetchRemovedItems = () => async (dispatch) => {
    dispatch({ type: "FETCH_ITEMS_REQUEST" });
    try {
        const url = " https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store";
        const response = await fetch(url, {
            method: "GET"
        });
        const result = await response.json();

        if (result) {
            dispatch({ type: "FETCH_REMOVED_ITEMS_SUCCESS", payload: result });
        } else {
            dispatch({ type: "FETCH_ITEMS_FAILURE", payload: result });
        }
    } catch (error) {
        console.error("Error occured while calling an api");
    };
}