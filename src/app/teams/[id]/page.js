"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Loader from "@/components/Loader";
import TeamMemberRow from "@/components/TeamMemberRow";

export default function EditTeamPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    teamName: "",
    description: "",
  });
  const [members, setMembers] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const response = await fetch(`/api/teams/${params.id}`);
      const data = await response.json();

      if (data.success) {
        setFormData({
          teamName: data.data.teamName,
          description: data.data.description,
        });
        setMembers(
          data.data.members.map((m) => ({
            id: m._id,
            name: m.name,
            gender: m.gender,
            dateOfBirth: m.dateOfBirth,
            contactNo: m.contactNo,
          }))
        );
      } else {
        alert("Error: " + data.error);
        router.push("/");
      }
    } catch (error) {
      alert("Failed to fetch team: " + error.message);
      router.push("/");
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.teamName.trim()) {
      newErrors.teamName = "Team name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    const validMembers = members.filter(
      (m) => m.name.trim() && m.gender && m.dateOfBirth && m.contactNo
    );
    if (validMembers.length === 0) {
      newErrors.members = "At least one complete team member is required";
    }

    const incompleteMembers = members.some(
      (m) => !m.name.trim() || !m.gender || !m.dateOfBirth || !m.contactNo
    );
    if (incompleteMembers && members.length > 0) {
      newErrors.members =
        "All member fields must be filled or remove the member";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("⚠️ Please fill in all required fields correctly before saving.");
      return;
    }

    if (!confirm("Are you sure you want to update this team?")) {
      return;
    }

    setLoading(true);

    try {
      const teamData = {
        ...formData,
        members: members
          .filter(
            (m) => m.name.trim() && m.gender && m.dateOfBirth && m.contactNo
          )
          .map((m) => ({
            name: m.name,
            gender: m.gender,
            dateOfBirth: m.dateOfBirth,
            contactNo: m.contactNo,
          })),
      };

      const response = await fetch(`/api/teams/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teamData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Team updated successfully!");
        router.push("/");
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to update team: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = () => {
    setMembers([
      ...members,
      { id: Date.now(), name: "", gender: "", dateOfBirth: "", contactNo: "" },
    ]);
  };

  const handleUpdateMember = (id, updatedMember) => {
    setMembers(members.map((m) => (m.id === id ? updatedMember : m)));
  };

  const handleDeleteMember = (id) => {
    if (members.length === 1) {
      alert(
        "⚠️ You must have at least one team member. Please add another member before removing this one."
      );
      return;
    }
    setMembers(members.filter((m) => m.id !== id));
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <Loader size='large' />
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 p-4 md:p-8'>
      <div className='max-w-3xl mx-auto'>
        <div className='bg-white rounded-lg shadow-md p-6'>
          <h1 className='text-3xl font-bold text-gray-800 mb-6'>Edit Team</h1>

          <form onSubmit={handleSubmit}>
            <div className='mb-6'>
              <label className='block text-gray-700 font-semibold mb-2'>
                Team Name <span className='text-red-500'>*</span>
              </label>
              <input
                type='text'
                value={formData.teamName}
                onChange={(e) =>
                  setFormData({ ...formData, teamName: e.target.value })
                }
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400 ${
                  errors.teamName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder='Enter team name'
              />
              {errors.teamName && (
                <p className='text-red-500 text-sm mt-1'>{errors.teamName}</p>
              )}
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-semibold mb-2'>
                Description <span className='text-red-500'>*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400 ${
                  errors.description ? "border-red-500" : "border-gray-300"
                }`}
                placeholder='Enter team description'
                rows='4'
              />
              {errors.description && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.description}
                </p>
              )}
            </div>

            <div className='mb-6'>
              <div className='flex justify-between items-center mb-3'>
                <label className='block text-gray-700 font-semibold'>
                  Team Members <span className='text-red-500'>*</span>
                </label>
                <button
                  type='button'
                  onClick={handleAddMember}
                  className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm cursor-pointer'
                >
                  + Add New Member
                </button>
              </div>
              {members.map((member) => (
                <TeamMemberRow
                  key={member.id}
                  member={member}
                  onUpdate={handleUpdateMember}
                  onDelete={handleDeleteMember}
                />
              ))}
              {errors.members && (
                <p className='text-red-500 text-sm mt-1'>{errors.members}</p>
              )}
            </div>

            <div className='flex gap-4'>
              <button
                type='submit'
                disabled={loading}
                className='flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:bg-gray-400 cursor-pointer'
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                type='button'
                onClick={() => {
                  if (
                    confirm("Are you sure you want to exit without saving?")
                  ) {
                    router.push("/");
                  }
                }}
                className='flex-1 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer'
              >
                Exit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

