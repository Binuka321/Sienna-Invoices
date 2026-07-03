import React, { useContext } from "react";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "./DeleteModal";
import { State } from "../context/stateContext";

export default function TableForm() {
  const {
    description,
    setDescription,
    quantity,
    setQuantity,
    price,
    setPrice,
    amount,
    list,
    total,
    isEditing,
    showModal,
    setShowModal,
    handleSubmit,
    editRow,
    deleteItem,
  } = useContext(State);

  return (
    <div className="p-8 md:p-16 bg-white shadow-lg rounded-lg max-w-lg mx-auto border border-gray-300">
      <ToastContainer position="top-right" theme="colored" />

      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-700">Receipt</h1>
        <p className="text-gray-500">Thank you for your business!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 mb-10">
        <h2 className="text-xl font-bold text-gray-700">Add Item</h2>
        <div className="flex flex-col">
          <label htmlFor="description" className="font-medium text-gray-600">
            Item Description
          </label>
          <input
            type="text"
            name="description"
            id="description"
            placeholder="e.g., Office Chair"
            maxLength={96}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col">
            <label htmlFor="quantity" className="font-medium text-gray-600">
              Quantity
            </label>
            <input
              type="text"
              name="quantity"
              id="quantity"
              placeholder="e.g., 2"
              maxLength={33}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="price" className="font-medium text-gray-600">
              Price
            </label>
            <input
              type="text"
              name="price"
              id="price"
              placeholder="e.g., 4500"
              maxLength={33}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="amount" className="font-medium text-gray-600">
              Amount
            </label>
            <p className="text-lg font-semibold text-gray-700">{amount}</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 transition-all"
        >
          {isEditing ? "Finish Editing" : "Add Item"}
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="w-full text-left border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2 border border-gray-300">Description</th>
              <th className="px-4 py-2 border border-gray-300">Quantity</th>
              <th className="px-4 py-2 border border-gray-300">Price</th>
              <th className="px-4 py-2 border border-gray-300">Amount</th>
              <th className="px-4 py-2 border border-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map(({ id, description, quantity, price, amount }) => (
              <tr key={id} className="odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition-all">
                <td className="px-4 py-2 border border-gray-300">{description}</td>
                <td className="px-4 py-2 border border-gray-300">{quantity}</td>
                <td className="px-4 py-2 border border-gray-300">{price}</td>
                <td className="px-4 py-2 border border-gray-300">{amount}</td>
                <td className="px-4 py-2 border border-gray-300 text-center">
                  <button onClick={() => editRow(id)} className="text-blue-600 hover:text-blue-800 mx-2">
                    <AiOutlineEdit size={20} />
                  </button>
                  <button onClick={() => deleteItem(id)} className="text-red-600 hover:text-red-800">
                    <AiOutlineDelete size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 text-right">
        <h2 className="text-xl font-bold text-gray-700">
          Total: <span className="text-blue-600">LKR. {total.toLocaleString()}</span>
        </h2>
      </div>
    </div>
  );
}
