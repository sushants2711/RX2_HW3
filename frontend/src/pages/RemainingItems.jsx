import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchAllInventoryItems, fetchRemovedItems } from '../redux/inventoryAction';


export const RemainingItems = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchAllInventoryItems());
        dispatch(fetchRemovedItems());
    }, []);

    const allItems = useSelector((state) => state.items);
    const removedItems = useSelector((state) => state.removedItems);
    const loadingMes = useSelector((state) => state.loading);
    const errorMes = useSelector((state) => state.error);

    const totalOfAllItemsQuantity = allItems.reduce((acc, curr) => acc + curr.itemQuantity, 0);

    const totalOdAllRemovedItemsQuantity = removedItems.reduce((acc, curr) => acc + curr.itemQuantity, 0);

    const remainingItems = totalOfAllItemsQuantity - totalOdAllRemovedItemsQuantity;

    return (
        <>
            <div className='container mt-5'>
                {loadingMes && <h3 className="text-center">Loading...</h3>}
                {errorMes && <h3 className="text-center text-danger">{errorMes}</h3>}
                {
                    !loadingMes && !errorMes && <>
                        <h1>Remaining Items In Inventory</h1>
                        <p>Inventory Total: {remainingItems}</p>
                    </>
                }
            </div>
        </>
    )
}
