# MK CARS HRMS Submission

This project is prepared in the required folder structure:

- `FirstName_LastName_MK_CARS_2025/backend-project`
- `FirstName_LastName_MK_CARS_2025/front-end`

## 1) ERD content (draw on paper)

Draw these 3 entities and their keys:

1. `mk_post`
   - `PostID` (PK)
   - `PostName`

2. `mk_employees`
   - `EmployeeID` (PK)
   - `PostID` (FK -> `mk_post.PostID`)
   - `FirstName`, `LastName`, `Gender`, `DateOfBirth`
   - `Email`, `PhoneNumber`, `Position`, `HireDate`, `Salary`
   - `Status`, `Department`, `Address`

3. `mk_user`
   - `UserID` (PK)
   - `EmployeeID` (FK -> `mk_employees.EmployeeID`)
   - `UserName`, `Password`

Relationships to draw:

- `mk_post (1) ----- (M) mk_employees`
- `mk_employees (1) ----- (1) mk_user` (or `1 --- M` if multiple accounts per employee are allowed)

## 2) DFD content (draw on paper)

### Context-level DFD (Level 0)

External entity:
- Human Resource Manager

System:
- MK Cars HR Management System

Data flows:
- HR Manager -> System: login details, employee details (create/update/delete)
- System -> HR Manager: authentication status, employee list, operation results
- System <-> Database: user data, session data, employee/post data

### Level 1 DFD

Processes:
- P1: Authenticate User
- P2: Manage Employee Records
- P3: View Employee Records
- P4: Manage Session

Data stores:
- D1: `mk_user`
- D2: `mk_employees`
- D3: `mk_post`
- D4: Session store (`mk_sessions`)

Main flows:
- HR Manager -> P1: username/password
- P1 <-> D1: read user credentials
- P1 -> P4: create session
- P4 <-> D4: write/read session
- HR Manager -> P2: employee form data
- P2 <-> D2: create/update/delete employee
- P2 <-> D3: validate/select post
- HR Manager -> P3: employee list request
- P3 <-> D2: fetch employee data
- P3 -> HR Manager: employee list

## 3) Backend setup and run

In `backend-project`:

1. Copy `.env.example` to `.env`
2. Update database credentials
3. Run SQL in `seed.sql` to create schema and sample records
4. Start server:

```bash
npm install
npm run dev
```

Backend URL: `http://localhost:4000`

## 4) Frontend setup and run

In `front-end`:

```bash
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 5) Default login account

From seeded database:
- Username: `admin`
- Password: `admin123`

