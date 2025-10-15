"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";
import ApprovalCheckbox from "@/components/ApprovalCheckbox";

export default function Home() {
  const router = useRouter();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [expandedTeams, setExpandedTeams] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [editingMember, setEditingMember] = useState(null);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async (search = "") => {
    setLoading(true);
    try {
      const url = search
        ? `/api/teams?search=${encodeURIComponent(search)}`
        : "/api/teams";
      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setTeams(data.data);
      }
    } catch (error) {
      alert("Error fetching teams: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    fetchTeams(value);
  };

  const handleDelete = async (teamId) => {
    if (!confirm("Are you sure you want to delete this team?")) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/teams/${teamId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        alert("Team deleted successfully");
        fetchTeams(searchQuery);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to delete team: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedTeams.length === 0) return;

    if (
      !confirm(
        `Are you sure you want to delete ${selectedTeams.length} team(s)?`
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/teams/bulk-delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedTeams }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        setSelectedTeams([]);
        fetchTeams(searchQuery);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to delete teams: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleTeamSelection = (teamId) => {
    setSelectedTeams((prev) =>
      prev.includes(teamId)
        ? prev.filter((id) => id !== teamId)
        : [...prev, teamId]
    );
  };

  const toggleExpandTeam = (teamId) => {
    setExpandedTeams((prev) =>
      prev.includes(teamId)
        ? prev.filter((id) => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();

    if (draggedItem === null || draggedItem === index) return;

    const newTeams = [...teams];
    const draggedTeam = newTeams[draggedItem];
    newTeams.splice(draggedItem, 1);
    newTeams.splice(index, 0, draggedTeam);

    setTeams(newTeams);
    setDraggedItem(index);
  };

  const handleDragEnd = async () => {
    const currentDraggedItem = draggedItem;
    setDraggedItem(null); // Reset immediately to fix opacity issue

    if (currentDraggedItem !== null) {
      try {
        const response = await fetch("/api/teams/reorder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ teams }),
        });

        const data = await response.json();

        if (!data.success) {
          alert("Error saving order: " + data.error);
          fetchTeams(searchQuery);
        }
      } catch (error) {
        alert("Failed to save order: " + error.message);
        fetchTeams(searchQuery);
      }
    }
  };

  const handleEditMember = (teamId, memberId) => {
    router.push(`/teams/${teamId}`);
  };

  const handleDeleteMember = async (teamId, memberId) => {
    if (!confirm("Are you sure you want to delete this member?")) {
      return;
    }

    setLoading(true);
    try {
      const team = teams.find((t) => t._id === teamId);
      const updatedMembers = team.members.filter((m) => m._id !== memberId);

      const response = await fetch(`/api/teams/${teamId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ members: updatedMembers }),
      });

      const data = await response.json();

      if (data.success) {
        fetchTeams(searchQuery);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to delete member: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 p-4 md:p-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='bg-white rounded-lg shadow-md p-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6'>
            <h1 className='text-3xl font-bold text-gray-800'>Team Status</h1>
            <button
              onClick={() => router.push("/teams/new")}
              className='w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer'
            >
              + New Team
            </button>
          </div>

          <div className='flex flex-col md:flex-row gap-4 mb-6'>
            <input
              type='text'
              placeholder='Search teams or members...'
              value={searchQuery}
              onChange={handleSearch}
              className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400'
            />
            {selectedTeams.length > 0 && (
              <button
                onClick={handleBulkDelete}
                className='w-full md:w-auto bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer'
              >
                Delete Selected ({selectedTeams.length})
              </button>
            )}
          </div>

          {loading ? (
            <div className='py-12'>
              <Loader size='large' />
            </div>
          ) : teams.length === 0 ? (
            <div className='text-center py-12 text-gray-500'>
              No teams found. Create your first team!
            </div>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full border-collapse'>
                <thead>
                  <tr className='bg-gray-100 border-b-2 border-gray-300'>
                    <th className='p-3 text-center w-12'>
                      <span className='text-gray-500 text-xs'>Order</span>
                    </th>
                    <th className='p-3 text-left'>
                      <input
                        type='checkbox'
                        checked={selectedTeams.length === teams.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTeams(teams.map((t) => t._id));
                          } else {
                            setSelectedTeams([]);
                          }
                        }}
                        className='w-4 h-4'
                      />
                    </th>
                    <th className='p-3 text-left font-semibold text-gray-700'>
                      Team Name
                    </th>
                    <th className='p-3 text-left font-semibold text-gray-700'>
                      Description
                    </th>
                    <th className='p-3 text-center font-semibold text-gray-700'>
                      Manager Approval
                    </th>
                    <th className='p-3 text-center font-semibold text-gray-700'>
                      Director Approval
                    </th>
                    <th className='p-3 text-center font-semibold text-gray-700'>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {teams.map((team, index) => (
                    <React.Fragment key={team._id}>
                      <tr
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={(e) => handleDragOver(e, index)}
                        onDragEnd={handleDragEnd}
                        className={`border-b border-gray-200 hover:bg-gray-50 ${
                          draggedItem === index ? "opacity-50" : ""
                        }`}
                      >
                        <td
                          className='p-3 text-center cursor-move'
                          title='Drag to reorder'
                        >
                          <span className='text-gray-500 text-xl font-bold'>
                            ⇅
                          </span>
                        </td>
                        <td className='p-3'>
                          <input
                            type='checkbox'
                            checked={selectedTeams.includes(team._id)}
                            onChange={() => toggleTeamSelection(team._id)}
                            className='w-4 h-4'
                          />
                        </td>
                        <td className='p-3'>
                          <button
                            onClick={() => toggleExpandTeam(team._id)}
                            className='text-blue-600 hover:underline font-medium cursor-pointer'
                          >
                            {expandedTeams.includes(team._id) ? "▼" : "▶"}{" "}
                            {team.teamName}
                          </button>
                        </td>
                        <td className='p-3 text-gray-600'>
                          {team.description}
                        </td>
                        <td className='p-3 text-center'>
                          <ApprovalCheckbox
                            teamId={team._id}
                            approvalType='manager'
                            initialStatus={team.managerApproval}
                            onStatusChange={(updatedTeam) => {
                              setTeams((prev) =>
                                prev.map((t) =>
                                  t._id === updatedTeam._id ? updatedTeam : t
                                )
                              );
                            }}
                          />
                        </td>
                        <td className='p-3 text-center'>
                          <ApprovalCheckbox
                            teamId={team._id}
                            approvalType='director'
                            initialStatus={team.directorApproval}
                            onStatusChange={(updatedTeam) => {
                              setTeams((prev) =>
                                prev.map((t) =>
                                  t._id === updatedTeam._id ? updatedTeam : t
                                )
                              );
                            }}
                          />
                        </td>
                        <td className='p-3 text-center'>
                          <div className='flex justify-center gap-2'>
                            <button
                              onClick={() => router.push(`/teams/${team._id}`)}
                              className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors cursor-pointer'
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(team._id)}
                              className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors cursor-pointer'
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expandedTeams.includes(team._id) &&
                        team.members &&
                        team.members.length > 0 && (
                          <tr key={`${team._id}-members`}>
                            <td colSpan='7' className='p-0'>
                              <div className='bg-gray-50 p-4 border-b border-gray-200'>
                                <h4 className='font-semibold text-gray-700 mb-3'>
                                  Team Members:
                                </h4>
                                <table className='w-full'>
                                  <thead>
                                    <tr className='border-b border-gray-300'>
                                      <th className='p-2 text-left text-sm font-semibold text-gray-600'>
                                        Name
                                      </th>
                                      <th className='p-2 text-left text-sm font-semibold text-gray-600'>
                                        Gender
                                      </th>
                                      <th className='p-2 text-left text-sm font-semibold text-gray-600'>
                                        Date of Birth
                                      </th>
                                      <th className='p-2 text-left text-sm font-semibold text-gray-600'>
                                        Contact No
                                      </th>
                                      <th className='p-2 text-center text-sm font-semibold text-gray-600'>
                                        Actions
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {team.members.map((member) => (
                                      <tr
                                        key={member._id}
                                        className='border-b border-gray-200'
                                      >
                                        <td className='p-2'>
                                          <span className='text-gray-700'>
                                            {member.name}
                                          </span>
                                        </td>
                                        <td className='p-2'>
                                          <span className='text-gray-700'>
                                            {member.gender}
                                          </span>
                                        </td>
                                        <td className='p-2'>
                                          <span className='text-gray-700'>
                                            {member.dateOfBirth}
                                          </span>
                                        </td>
                                        <td className='p-2'>
                                          <span className='text-gray-700'>
                                            {member.contactNo}
                                          </span>
                                        </td>
                                        <td className='p-2 text-center'>
                                          <div className='flex justify-center gap-2'>
                                            <button
                                              onClick={() =>
                                                handleEditMember(
                                                  team._id,
                                                  member._id
                                                )
                                              }
                                              className='bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs transition-colors cursor-pointer'
                                            >
                                              Edit
                                            </button>
                                            <button
                                              onClick={() =>
                                                handleDeleteMember(
                                                  team._id,
                                                  member._id
                                                )
                                              }
                                              className='bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs transition-colors cursor-pointer'
                                            >
                                              Delete
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                        )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

