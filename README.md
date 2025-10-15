# Team Status Management System

A team management application with approval workflows built with Next.js, MongoDB, and Tailwind CSS.

## 🚀 Live Demo

**[View Live Application](https://aprosoft-assignment.vercel.app/)**

## Features

- Complete CRUD operations for teams
- Manager and Director approval system (3-state checkbox)
- Drag and drop team reordering
- Master-detail view for team members
- Search functionality
- Bulk delete operations
- Form validation
- Responsive design

## Tech Stack

- **Next.js 15** - React framework
- **MongoDB** - Database (via Mongoose)
- **Tailwind CSS 4** - Styling

## Setup

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Configure MongoDB:**

Create `.env.local` file:

```env
MONGODB_URI=mongodb://localhost:27017/aprosoft_teams
```

For MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aprosoft_teams?retryWrites=true&w=majority
```

3. **Start development server:**

```bash
npm run dev
```

4. **Open browser:**

```
http://localhost:3000
```

## Usage

### Create Team

- Click "+ New Team"
- Fill in team name and description
- Add team members (name, gender, DOB, contact)
- Click "Save Team"

### Manage Teams

- **Edit:** Click Edit button
- **Delete:** Click Delete button or use bulk delete
- **Reorder:** Drag rows using the ⇅ icon
- **Search:** Type in search box
- **Approve:** Click circles under Manager/Director columns
  - Gray = No Action
  - Green ✓ = Approved
  - Red ✕ = Not Approved

### View Members

- Click ▶ arrow next to team name to expand
- Members show: Name, Gender, DOB, Contact Number
- Delete members using Delete button

## Project Structure

```
src/
├── app/
│   ├── api/teams/          # API endpoints
│   ├── teams/              # Team pages (new, edit)
│   └── page.js             # Main listing page
├── components/
│   ├── ApprovalCheckbox.js # 3-state approval
│   ├── Loader.js           # Loading spinner
│   └── TeamMemberRow.js    # Member form row
├── lib/
│   └── mongodb.js          # Database connection
└── models/
    └── Team.js             # Team schema
```

## Database Schema

```javascript
Team {
  teamName: String (required)
  description: String (required)
  members: [{
    name: String (required)
    gender: String (required) // Male, Female, Other
    dateOfBirth: String (required)
    contactNo: String (required)
  }]
  managerApproval: String // pending, approved, notApproved
  directorApproval: String // pending, approved, notApproved
  order: Number
  timestamps: true
}
```

---

