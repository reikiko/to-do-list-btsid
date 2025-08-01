import React, { useState, useEffect } from "react";
import { ChevronLeft, Plus, Trash2, Edit3, Check } from "lucide-react";
import apiCall from "../utils/apiCall";

// Checklist Detail Component
const ChecklistDetail = ({ checklist, onBack }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newItemName, setNewItemName] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await apiCall(`/checklist/${checklist.id}/item`);
      setItems(response?.data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setLoading(false);
    }
  };

  const createItem = async () => {
    if (!newItemName.trim()) return;

    try {
      await apiCall(`/checklist/${checklist.id}/item`, {
        method: "POST",
        body: JSON.stringify({ itemName: newItemName }),
      });

      setNewItemName("");
      setShowCreateForm(false);
      fetchItems();
    } catch (error) {
      console.error("Failed to create item:", error);
    }
  };

  const toggleItemStatus = async (itemId) => {
    try {
      await apiCall(`/checklist/${checklist.id}/item/${itemId}`, {
        method: "PUT",
      });
      fetchItems();
    } catch (error) {
      console.error("Failed to toggle item status:", error);
    }
  };

  const deleteItem = async (itemId) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      await apiCall(`/checklist/${checklist.id}/item/${itemId}`, {
        method: "DELETE",
      });
      fetchItems();
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  const renameItem = async (itemId) => {
    if (!editName.trim()) return;

    try {
      await apiCall(`/checklist/${checklist.id}/item/rename/${itemId}`, {
        method: "PUT",
        body: JSON.stringify({ itemName: editName }),
      });

      setEditingItem(null);
      setEditName("");
      fetchItems();
    } catch (error) {
      console.error("Failed to rename item:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <button
              onClick={onBack}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {checklist.name}
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white mt-2">
        {/* Add New Item */}
        <div className="bg-white rounded-xl shadow-sm mb-6 p-6">
          {showCreateForm ? (
            <div className="flex flex-col space-y-2">
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="Enter item name..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
              <button
                onClick={createItem}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewItemName("");
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCreateForm(true)}
              className="w-full flex items-center justify-center py-3 border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-lg transition-colors text-gray-500 hover:text-gray-700"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add new item
            </button>
          )}
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm border p-4"
            >
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleItemStatus(item.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    item.itemCompletionStatus
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-300 hover:border-green-500"
                  }`}
                >
                  {item.itemCompletionStatus && <Check className="w-4 h-4" />}
                </button>

                {editingItem === item.id ? (
                  <div className="flex-1 flex space-x-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      autoFocus
                    />
                    <button
                      onClick={() => renameItem(item.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingItem(null);
                        setEditName("");
                      }}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <span
                      className={`flex-1 ${item.itemCompletionStatus ? "line-through text-gray-500" : "text-gray-900"}`}
                    >
                      {item.name}
                    </span>
                    <button
                      onClick={() => {
                        setEditingItem(item.id);
                        setEditName(item.name);
                      }}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-red-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-5">
            <div className="text-gray-400 mb-4">
              <Check className="w-10 h-10 mx-auto" />
            </div>
            <h3 className="text-md font-medium text-gray-900 mb-2">
              No items yet
            </h3>
            <p className="text-gray-500 text-sm">
              Add your first item to get started!
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ChecklistDetail;
