CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

CREATE TABLE Accounts (
	AccountID INT PRIMARY KEY,
	AccountHolder VARCHAR(100),
	Balance DECIMAL(12, 2)
);

INSERT INTO Accounts VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);

SELECT * FROM Accounts;

BEGIN TRANSACTION

UPDATE Accounts
SET Balance = Balance - 10000
WHERE AccountID = 101;

UPDATE Accounts
SET Balance = Balance + 10000
WHERE AccountID = 102;

COMMIT TRANSACTION;

SELECT * FROM Accounts;