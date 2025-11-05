import React, { useEffect } from 'react'
import { fetchAllInventoryItems } from '../redux/inventoryAction'
import { useDispatch, useSelector } from 'react-redux';

export const Admin = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchAllInventoryItems());
    }, []);

    const data = useSelector((state) => state.items);
    const loadingMes = useSelector((state) => state.loading);
    const errorMes = useSelector((state) => state.error);

    const totalInventoryItems = data.reduce((acc, curr) => acc + curr.itemQuantity, 0);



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
                {!loadingMes && !errorMes && <h3>Total Inventory Items: {totalInventoryItems}</h3>}
            </div>
        </>
    )
}
