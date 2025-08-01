import React, { useState, useEffect } from "react";
import { Plus, LogOut } from "lucide-react";
import apiCall from "../utils/apiCall";
import ChecklistCard from "./ChecklistCard";

// Main Dashboard Component
const Dashboard = ({ onLogout }) => {
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newChecklistName, setNewChecklistName] = useState("");

  const colors = [
    "from-red-400 to-red-600",
    "from-blue-400 to-blue-600",
    "from-green-400 to-green-600",
    "from-purple-400 to-purple-600",
    "from-yellow-400 to-yellow-600",
    "from-pink-400 to-pink-600",
    "from-indigo-400 to-indigo-600",
    "from-teal-400 to-teal-600",
  ];

  useEffect(() => {
    fetchChecklists();
  }, []);

  const onBack = () => {
    fetchChecklists();
  };

  const fetchChecklists = async () => {
    try {
      const response = await apiCall("/checklist");
      setChecklists(response?.data);
    } catch (error) {
      console.error("Failed to fetch checklists:", error);
    } finally {
      setLoading(false);
    }
  };

  const createChecklist = async () => {
    if (!newChecklistName.trim()) return;

    try {
      await apiCall("/checklist", {
        method: "POST",
        body: JSON.stringify({ name: newChecklistName }),
      });

      setNewChecklistName("");
      setShowCreateForm(false);
      fetchChecklists();
    } catch (error) {
      console.error("Failed to create checklist:", error);
    }
  };

  const deleteChecklist = async (checklistId) => {
    if (!confirm("Are you sure you want to delete this checklist?")) return;

    try {
      await apiCall(`/checklist/${checklistId}`, { method: "DELETE" });
      fetchChecklists();
    } catch (error) {
      console.error("Failed to delete checklist:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your checklists...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white to-gray-300">
      <header className="bg-white shadow-sm border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">My Checklists</h1>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 cursor-pointer bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Create New Checklist Card */}
          <div className="bg-white max-h-48 rounded-xl shadow-sm border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors">
            {showCreateForm ? (
              <div className="p-6 h-48 flex flex-col justify-between">
                <input
                  type="text"
                  value={newChecklistName}
                  onChange={(e) => setNewChecklistName(e.target.value)}
                  placeholder="Checklist name..."
                  maxLength="20"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    onClick={createChecklist}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewChecklistName("");
                    }}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-3 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowCreateForm(true)}
                className="w-full h-48 flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 hover:shadow-md rounded-xl transition-all"
              >
                <Plus className="w-12 h-12 mb-2" />
                <span className="text-lg font-medium">New Checklist</span>
              </button>
            )}
          </div>

          {/* Existing Checklists */}
          {checklists.map((checklist, index) => (
            <ChecklistCard
              key={checklist.id}
              checklist={checklist}
              color={colors[index % colors.length]}
              onDelete={() => deleteChecklist(checklist.id)}
              onBack={onBack}
            />
          ))}
        </div>

        {checklists.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Plus className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No checklists yet
            </h3>
            <p className="text-gray-500">
              Create your first checklist to get started!
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
