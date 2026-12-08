CREATE DATABASE ShoppingDB;
GO

USE ShoppingDB;
GO

CREATE TABLE Customers (
	CustomerID INT PRIMARY KEY IDENTITY(1, 1),
	CustomerName VARCHAR(100) NOT NULL,
	Email VARCHAR(100) UNIQUE,
	City VARCHAR(100)
);

CREATE TABLE Orders (
	OrderID INT PRIMARY KEY IDENTITY(101, 1),
	CustomerID INT,
	OrderDate DATE,
	Amount INT,
	FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

INSERT INTO Customers (CustomerName, Email, City)
VALUES
('Kiran', 'kiran@example.com', 'Hyderabad'),
('Meera', 'meera@example.com', 'Mumbai'),
('David', 'david@example.com', 'Bangalore'),
('Farhan', 'farhan@example.com', 'Delhi'),
('Kavya', 'kavya@example.com', 'Chennai');

INSERT INTO Orders (CustomerID, OrderDate, Amount)
VALUES
(1, '2026-12-01', 15000),
(2, '2026-12-02', 8500),
(1, '2026-12-03', 22000),
(3, '2026-12-04', 4500),
(4, '2026-12-05', 12000),
(2, '2026-12-06', 7500);

SELECT * FROM Customers;
SELECT * FROM Orders;

UPDATE Customers
SET City = 'Hyderabad'
WHERE CustomerID = 2;