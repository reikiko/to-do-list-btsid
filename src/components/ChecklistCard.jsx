import React, { useState } from "react";
import ChecklistDetail from "./ChecklistDetail.jsx";
import { Trash2 } from "lucide-react";

// Checklist Card Component
const ChecklistCard = ({ checklist, color, onDelete, onBack }) => {
  const [showDetails, setShowDetails] = useState(false);

  if (showDetails) {
    return (
      <ChecklistDetail
        checklist={checklist}
        onBack={() => {
          setShowDetails(false);
          onBack();
        }}
      />
    );
  }

  return (
    <div
      className={`bg-gradient-to-br ${color} rounded-xl shadow-lg overflow-hidden text-white h-48`}
    >
      <div className="p-6 flex flex-col justify-between h-full">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold truncate">{checklist.name}</h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="bg-black/20 hover:bg-black/30 p-2 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-sm opacity-90">
            Items: {checklist.items?.length || 0}
          </div>
          <button
            onClick={() => setShowDetails(true)}
            className="w-full bg-black/20 hover:bg-black/30 text-white py-2 px-4 rounded-lg transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChecklistCard;
