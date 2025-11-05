import React, { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { addEntry, removeFromStoreage } from '../redux/inventoryAction';

export const AddnewItems = () => {

    const dispatch = useDispatch()

    const loadingMes = useSelector((state) => state.loading);
    const errorMes = useSelector((state) => state.error);


    const [formData, setFormData] = useState({
        itemName: "",
        itemQuantity: "",
        entryType: ""
    });

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setFormData({
            ...formData,
            [name]: name === "itemQuantity" ? Number(value) : value
        });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        if (formData.entryType === "Add to storage") {
            dispatch(addEntry(formData));
        } else {
            dispatch(removeFromStoreage(formData));
        };
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center text-primary mb-4">Inventory Admin App</h1>

            <form className="border p-4 rounded shadow" onSubmit={handleFormSubmit}>
                <div className="mb-3">
                    <label htmlFor="item" className="form-label">Item Name:</label>
                    <input
                        type="text"
                        className="form-control"
                        name="itemName"
                        id="itemName"
                        placeholder="Enter item name"
                        onChange={handleChange}
                        value={formData.itemName}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">Item Quantity:</label>
                    <input
                        type="number"
                        className="form-control"
                        name="itemQuantity"
                        id="quantity"
                        placeholder="Enter quantity"
                        onChange={handleChange}
                        value={formData.itemQuantity}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="entry" className="form-label">Entry Type:</label>
                    <select className="form-select" name="entryType" id="entry" onChange={handleChange} value={formData.entryType}>
                        <option value="Add to storage">Add to Storage</option>
                        <option value="Remove from storage">Remove from Storage</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-success w-100" disabled={loadingMes}>
                    {loadingMes ? "Loading..." : "Add Item Data"}
                </button>

                {errorMes && <p className="text-danger mt-2">{errorMes}</p>}
            </form>
        </div>
    );
};
