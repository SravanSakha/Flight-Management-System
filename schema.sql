-- ============================================
-- FLIGHT MANAGEMENT SYSTEM - Database Schema
-- DBMS Project 2025-26 | Team: Code & Query
-- Normalized to 3NF
-- ============================================

CREATE DATABASE IF NOT EXISTS flight_management;
USE flight_management;

-- ============================================
-- TABLE DEFINITIONS
-- ============================================

-- TABLE: Aircraft
CREATE TABLE Aircraft (
    Aircraft_ID  VARCHAR(10)  PRIMARY KEY,
    Model        VARCHAR(50)  NOT NULL,
    Capacity     INT          NOT NULL
);

-- TABLE: Flight
CREATE TABLE Flight (
    Flight_ID       VARCHAR(10)  PRIMARY KEY,
    Aircraft_ID     VARCHAR(10)  NOT NULL,
    Source          VARCHAR(50)  NOT NULL,
    Destination     VARCHAR(50)  NOT NULL,
    Departure_Time  DATETIME     NOT NULL,
    Arrival_Time    DATETIME     NOT NULL,
    Status          VARCHAR(20)  DEFAULT 'On Time',
    FOREIGN KEY (Aircraft_ID) REFERENCES Aircraft(Aircraft_ID)
);

-- TABLE: Passenger
CREATE TABLE Passenger (
    Passenger_ID  VARCHAR(10)  PRIMARY KEY,
    Name          VARCHAR(100) NOT NULL,
    Gender        CHAR(1)      CHECK (Gender IN ('M','F','O')),
    Age           INT          CHECK (Age > 0 AND Age < 130),
    Contact_No    VARCHAR(15),
    Email         VARCHAR(100) UNIQUE
);

-- TABLE: Booking
CREATE TABLE Booking (
    Booking_ID    VARCHAR(10)  PRIMARY KEY,
    Flight_ID     VARCHAR(10)  NOT NULL,
    Passenger_ID  VARCHAR(10)  NOT NULL,
    Booking_Date  DATE         NOT NULL,
    Seat_No       VARCHAR(10),
    Status        VARCHAR(20)  DEFAULT 'Confirmed',
    FOREIGN KEY (Flight_ID)    REFERENCES Flight(Flight_ID),
    FOREIGN KEY (Passenger_ID) REFERENCES Passenger(Passenger_ID)
);

-- TABLE: Crew
CREATE TABLE Crew (
    Crew_ID    VARCHAR(10)  PRIMARY KEY,
    Name       VARCHAR(100) NOT NULL,
    Position   VARCHAR(50),
    Flight_ID  VARCHAR(10),
    FOREIGN KEY (Flight_ID) REFERENCES Flight(Flight_ID)
);

-- ============================================
-- SAMPLE DATA
-- ============================================

INSERT INTO Aircraft VALUES
  ('A001', 'Boeing 737',  180),
  ('A002', 'Airbus A320', 150),
  ('A003', 'Boeing 777',  300);

INSERT INTO Flight VALUES
  ('FL101','A001','Delhi',    'Mumbai',    '2025-06-10 08:00:00','2025-06-10 10:00:00','On Time'),
  ('FL102','A002','Hyderabad','Bangalore', '2025-06-10 11:00:00','2025-06-10 12:15:00','On Time'),
  ('FL103','A003','Chennai',  'Delhi',     '2025-06-10 14:30:00','2025-06-10 17:00:00','Delayed'),
  ('FL104','A001','Kolkata',  'Pune',      '2025-06-11 06:00:00','2025-06-11 08:30:00','On Time');

INSERT INTO Passenger VALUES
  ('P001','Arjun Sharma','M',28,'+91 9876543210','arjun@example.com'),
  ('P002','Priya Reddy', 'F',24,'+91 9123456780','priya@example.com'),
  ('P003','Ravi Kumar',  'M',35,'+91 9012345678','ravi@example.com'),
  ('P004','Sneha Nair',  'F',30,'+91 9988776655','sneha@example.com'),
  ('P005','Kiran Bose',  'M',22,'+91 9871234560','kiran@example.com');

INSERT INTO Booking VALUES
  ('B001','FL101','P001','2025-06-01','12A','Confirmed'),
  ('B002','FL101','P002','2025-06-02','14B','Confirmed'),
  ('B003','FL102','P003','2025-06-03','3C', 'Confirmed'),
  ('B004','FL103','P004','2025-06-04','22A','Confirmed'),
  ('B005','FL104','P005','2025-06-05','7D', 'Confirmed');

INSERT INTO Crew VALUES
  ('C001','Capt. Vikram Singh', 'Pilot',            'FL101'),
  ('C002','Capt. Ananya Das',   'Co-Pilot',         'FL101'),
  ('C003','Meena Iyer',         'Flight Attendant', 'FL102'),
  ('C004','Rohan Gupta',        'Engineer',         'FL103'),
  ('C005','Capt. Nidhi Patel',  'Pilot',            'FL104');

-- ============================================
-- SQL QUERIES
-- ============================================

-- 1. All passengers on Flight FL101
SELECT P.Name, B.Seat_No, B.Status
FROM Passenger P
JOIN Booking B ON P.Passenger_ID = B.Passenger_ID
WHERE B.Flight_ID = 'FL101';

-- 2. Total bookings per flight
SELECT F.Flight_ID, F.Source, F.Destination,
       COUNT(B.Booking_ID) AS Total_Passengers
FROM Flight F
LEFT JOIN Booking B ON F.Flight_ID = B.Flight_ID AND B.Status = 'Confirmed'
GROUP BY F.Flight_ID, F.Source, F.Destination;

-- 3. Available seats per flight
SELECT F.Flight_ID,
       A.Model,
       A.Capacity,
       COUNT(B.Booking_ID)                   AS Booked,
       A.Capacity - COUNT(B.Booking_ID)      AS Available
FROM Flight F
JOIN Aircraft A ON F.Aircraft_ID = A.Aircraft_ID
LEFT JOIN Booking B ON F.Flight_ID = B.Flight_ID AND B.Status = 'Confirmed'
GROUP BY F.Flight_ID, A.Model, A.Capacity;

-- 4. Crew assigned to a flight
SELECT C.Crew_ID, C.Name, C.Position
FROM Crew C
WHERE C.Flight_ID = 'FL101';

-- 5. Full booking history of a passenger
SELECT B.Booking_ID, F.Source, F.Destination,
       F.Departure_Time, B.Seat_No, B.Status
FROM Booking B
JOIN Flight F ON B.Flight_ID = F.Flight_ID
WHERE B.Passenger_ID = 'P001';

-- 6. Delayed or cancelled flights
SELECT Flight_ID, Source, Destination, Status
FROM Flight
WHERE Status IN ('Delayed', 'Cancelled');

-- 7. Flights with available seats (not full)
SELECT F.Flight_ID, F.Source, F.Destination,
       A.Capacity - COUNT(B.Booking_ID) AS Available
FROM Flight F
JOIN Aircraft A ON F.Aircraft_ID = A.Aircraft_ID
LEFT JOIN Booking B ON F.Flight_ID = B.Flight_ID AND B.Status = 'Confirmed'
GROUP BY F.Flight_ID, A.Capacity
HAVING Available > 0;
