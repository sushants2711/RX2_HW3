import React, { useEffect } from 'react'
import { fetchRemovedItems } from '../redux/inventoryAction'
import { useDispatch, useSelector } from 'react-redux';

export const RemoveItems = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchRemovedItems());
    }, []);

    const data = useSelector((state) => state.removedItems);
    const loadingMes = useSelector((state) => state.loading);
    const errorMes = useSelector((state) => state.error);

    const totalRemovedInventoryItems = data.reduce((acc, curr) => acc + curr.itemQuantity, 0);



    return (
        <>
            <div className='container mt-5'>
                {loadingMes && <h3 className="text-center">Loading...</h3>}
                {errorMes && <h3 className="text-center text-danger">{errorMes}</h3>}
                {!loadingMes && !errorMes && <ul>
                    {
                        data.map((curr) => (
                            <li key={curr._id}>{curr.itemName} - {curr.itemQuantity}</li>
                        ))
                    }
                </ul>}
                {!loadingMes && !errorMes && <h3>Removed Total Items: {totalRemovedInventoryItems}</h3>}
            </div>
        </>
    )
}
