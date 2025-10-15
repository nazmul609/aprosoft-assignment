"use client";

import { useState } from "react";

export default function ApprovalCheckbox({
  teamId,
  approvalType,
  initialStatus = "pending",
  onStatusChange,
}) {
  const [status, setStatus] = useState(initialStatus);
  const [isLoading, setIsLoading] = useState(false);

  const statusCycle = {
    pending: "approved",
    approved: "notApproved",
    notApproved: "pending",
  };

  const statusLabels = {
    pending: "No Action Taken",
    approved: "Approved",
    notApproved: "Not Approved",
  };

  const handleClick = async () => {
    const nextStatus = statusCycle[status];
    setIsLoading(true);

    try {
      const response = await fetch(`/api/teams/${teamId}/approval`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approvalType, status: nextStatus }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus(nextStatus);
        if (onStatusChange) {
          onStatusChange(data.data);
        }
        // Show success message
        alert(data.message);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to update status: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = () => {
    if (isLoading) {
      return (
        <div className='w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin'></div>
      );
    }

    if (status === "pending") {
      return <div className='w-6 h-6 rounded-full bg-gray-400'></div>;
    }

    if (status === "approved") {
      return (
        <div className='w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold'>
          ✓
        </div>
      );
    }

    if (status === "notApproved") {
      return (
        <div className='w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-bold'>
          ✕
        </div>
      );
    }
  };

  return (
    <div
      className='inline-block cursor-pointer'
      onClick={handleClick}
      title={statusLabels[status]}
    >
      {getIcon()}
    </div>
  );
}

