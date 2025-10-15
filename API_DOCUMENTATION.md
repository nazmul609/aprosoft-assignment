# API Documentation

REST API for Team Status Management System.

## Base URL

```
http://localhost:3000/api
```

## Response Format

**Success:**

```json
{
  "success": true,
  "data": {
    /* response data */
  }
}
```

**Error:**

```json
{
  "success": false,
  "error": "Error message"
}
```

---

## Endpoints

### 1. Get All Teams

```http
GET /api/teams
GET /api/teams?search=keyword
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "teamName": "Development Team",
      "description": "Team description",
      "members": [
        {
          "_id": "...",
          "name": "John Doe",
          "gender": "Male",
          "dateOfBirth": "1990-01-01",
          "contactNo": "1234567890"
        }
      ],
      "managerApproval": "pending",
      "directorApproval": "approved",
      "order": 0,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 2. Create Team

```http
POST /api/teams
Content-Type: application/json
```

**Request:**

```json
{
  "teamName": "New Team",
  "description": "Team description",
  "members": [
    {
      "name": "John Doe",
      "gender": "Male",
      "dateOfBirth": "1990-01-01",
      "contactNo": "1234567890"
    }
  ]
}
```

**Response:** `201 Created`

---

### 3. Get Single Team

```http
GET /api/teams/:id
```

---

### 4. Update Team

```http
PUT /api/teams/:id
Content-Type: application/json
```

**Request:**

```json
{
  "teamName": "Updated Name",
  "description": "Updated description",
  "members": [...]
}
```

---

### 5. Delete Team

```http
DELETE /api/teams/:id
```

---

### 6. Bulk Delete

```http
POST /api/teams/bulk-delete
Content-Type: application/json
```

**Request:**

```json
{
  "ids": ["id1", "id2", "id3"]
}
```

**Response:**

```json
{
  "success": true,
  "message": "3 team(s) deleted successfully"
}
```

---

### 7. Reorder Teams

```http
POST /api/teams/reorder
Content-Type: application/json
```

**Request:**

```json
{
  "teams": [{ "_id": "id1" }, { "_id": "id2" }, { "_id": "id3" }]
}
```

---

### 8. Update Approval

```http
PATCH /api/teams/:id/approval
Content-Type: application/json
```

**Request:**

```json
{
  "approvalType": "manager",
  "status": "approved"
}
```

**Options:**

- `approvalType`: `"manager"` or `"director"`
- `status`: `"pending"`, `"approved"`, or `"notApproved"`

**Response:**

```json
{
  "success": true,
  "data": {
    /* updated team */
  },
  "message": "Team Status Saved"
}
```

---

## Error Codes

| Code | Description  |
| ---- | ------------ |
| 200  | Success      |
| 201  | Created      |
| 400  | Bad Request  |
| 404  | Not Found    |
| 500  | Server Error |

---

## cURL Examples

**Get all teams:**

```bash
curl http://localhost:3000/api/teams
```

**Create team:**

```bash
curl -X POST http://localhost:3000/api/teams \
  -H "Content-Type: application/json" \
  -d '{
    "teamName": "Test Team",
    "description": "Description",
    "members": [{"name": "John", "gender": "Male", "dateOfBirth": "1990-01-01", "contactNo": "1234567890"}]
  }'
```

**Update approval:**

```bash
curl -X PATCH http://localhost:3000/api/teams/TEAM_ID/approval \
  -H "Content-Type: application/json" \
  -d '{"approvalType": "manager", "status": "approved"}'
```

**Bulk delete:**

```bash
curl -X POST http://localhost:3000/api/teams/bulk-delete \
  -H "Content-Type: application/json" \
  -d '{"ids": ["id1", "id2"]}'
```

---

**Last Updated:** October 2025

