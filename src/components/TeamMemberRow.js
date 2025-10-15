"use client";

export default function TeamMemberRow({ member, onUpdate, onDelete }) {
  const handleFieldChange = (field, value) => {
    onUpdate(member.id, { ...member, [field]: value });
  };

  return (
    <div className='border border-gray-200 rounded-lg p-4 mb-4 bg-gray-50'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-3'>
        {/* Name */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Name <span className='text-red-500'>*</span>
          </label>
          <input
            type='text'
            value={member.name || ""}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            placeholder='Enter member name'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400'
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Gender <span className='text-red-500'>*</span>
          </label>
          <select
            value={member.gender || ""}
            onChange={(e) => handleFieldChange("gender", e.target.value)}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900'
            required
          >
            <option value=''>Select Gender</option>
            <option value='Male'>Male</option>
            <option value='Female'>Female</option>
            <option value='Other'>Other</option>
          </select>
        </div>

        {/* Date of Birth */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Date of Birth <span className='text-red-500'>*</span>
          </label>
          <input
            type='date'
            value={member.dateOfBirth || ""}
            onChange={(e) => handleFieldChange("dateOfBirth", e.target.value)}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900'
            required
          />
        </div>

        {/* Contact Number */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Contact No <span className='text-red-500'>*</span>
          </label>
          <input
            type='tel'
            value={member.contactNo || ""}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              handleFieldChange("contactNo", value);
            }}
            placeholder='Enter contact number'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400'
            required
          />
        </div>
      </div>

      <button
        type='button'
        onClick={() => onDelete(member.id)}
        className='w-full md:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer'
      >
        Remove Member
      </button>
    </div>
  );
}

