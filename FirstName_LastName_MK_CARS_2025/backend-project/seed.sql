CREATE DATABASE IF NOT EXISTS mk_cars;
USE mk_cars;

CREATE TABLE IF NOT EXISTS mk_post (
  PostID INT AUTO_INCREMENT PRIMARY KEY,
  PostName VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS mk_employees (
  EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
  PostID INT,
  FirstName VARCHAR(100) NOT NULL,
  LastName VARCHAR(100) NOT NULL,
  Gender VARCHAR(20),
  DateOfBirth DATE,
  Email VARCHAR(150) UNIQUE,
  PhoneNumber VARCHAR(30),
  Position VARCHAR(100),
  HireDate DATE,
  Salary DECIMAL(12,2),
  Status VARCHAR(50),
  Department VARCHAR(100),
  Address VARCHAR(255),
  CONSTRAINT fk_employee_post FOREIGN KEY (PostID) REFERENCES mk_post(PostID)
);

CREATE TABLE IF NOT EXISTS mk_user (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  EmployeeID INT NOT NULL,
  UserName VARCHAR(100) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  CONSTRAINT fk_user_employee FOREIGN KEY (EmployeeID) REFERENCES mk_employees(EmployeeID)
);

-- Safe to run more than once (skips if data already exists)
INSERT INTO mk_post (PostName)
SELECT 'Human Resource Manager'
WHERE NOT EXISTS (
  SELECT 1 FROM mk_post WHERE PostName = 'Human Resource Manager'
);

INSERT INTO mk_employees
  (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Address)
SELECT
  p.PostID,
  'Admin',
  'User',
  'Male',
  '1995-01-01',
  'admin@mkcars.com',
  '0780000000',
  'HR Manager',
  '2022-01-01',
  1500000.00,
  'Active',
  'HR',
  'Huye'
FROM mk_post p
WHERE p.PostName = 'Human Resource Manager'
  AND NOT EXISTS (
    SELECT 1 FROM mk_employees WHERE Email = 'admin@mkcars.com'
  );

-- Password for username admin is: admin123
INSERT INTO mk_user (EmployeeID, UserName, Password)
SELECT
  e.EmployeeID,
  'admin',
  '$2b$10$f62VIVbGerhMGJhDSRp5ceqRyFwT3SDWABnKRk/hT3P2oGM3rz2aa'
FROM mk_employees e
WHERE e.Email = 'admin@mkcars.com'
  AND NOT EXISTS (
    SELECT 1 FROM mk_user WHERE UserName = 'admin'
  );
