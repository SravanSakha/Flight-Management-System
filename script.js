// ===================== DATABASE (In-Memory) =====================

let aircraft = [
  { Aircraft_ID: 'A001', Model: 'Boeing 737', Capacity: 180 },
  { Aircraft_ID: 'A002', Model: 'Airbus A320', Capacity: 150 },
  { Aircraft_ID: 'A003', Model: 'Boeing 777', Capacity: 300 },
];

let flights = [
  { Flight_ID: 'FL101', Aircraft_ID: 'A001', Source: 'Delhi',     Destination: 'Mumbai',    Departure_Time: '2025-06-10T08:00', Arrival_Time: '2025-06-10T10:00', Status: 'On Time'  },
  { Flight_ID: 'FL102', Aircraft_ID: 'A002', Source: 'Hyderabad', Destination: 'Bangalore', Departure_Time: '2025-06-10T11:00', Arrival_Time: '2025-06-10T12:15', Status: 'On Time'  },
  { Flight_ID: 'FL103', Aircraft_ID: 'A003', Source: 'Chennai',   Destination: 'Delhi',     Departure_Time: '2025-06-10T14:30', Arrival_Time: '2025-06-10T17:00', Status: 'Delayed'  },
  { Flight_ID: 'FL104', Aircraft_ID: 'A001', Source: 'Kolkata',   Destination: 'Pune',      Departure_Time: '2025-06-11T06:00', Arrival_Time: '2025-06-11T08:30', Status: 'On Time'  },
];

let passengers = [
  { Passenger_ID: 'P001', Name: 'Arjun Sharma',   Gender: 'M', Age: 28, Contact_No: '+91 9876543210', Email: 'arjun@example.com'   },
  { Passenger_ID: 'P002', Name: 'Priya Reddy',    Gender: 'F', Age: 24, Contact_No: '+91 9123456780', Email: 'priya@example.com'   },
  { Passenger_ID: 'P003', Name: 'Ravi Kumar',     Gender: 'M', Age: 35, Contact_No: '+91 9012345678', Email: 'ravi@example.com'    },
  { Passenger_ID: 'P004', Name: 'Sneha Nair',     Gender: 'F', Age: 30, Contact_No: '+91 9988776655', Email: 'sneha@example.com'   },
  { Passenger_ID: 'P005', Name: 'Kiran Bose',     Gender: 'M', Age: 22, Contact_No: '+91 9871234560', Email: 'kiran@example.com'   },
];

let bookings = [
  { Booking_ID: 'B001', Flight_ID: 'FL101', Passenger_ID: 'P001', Booking_Date: '2025-06-01', Seat_No: '12A', Status: 'Confirmed' },
  { Booking_ID: 'B002', Flight_ID: 'FL101', Passenger_ID: 'P002', Booking_Date: '2025-06-02', Seat_No: '14B', Status: 'Confirmed' },
  { Booking_ID: 'B003', Flight_ID: 'FL102', Passenger_ID: 'P003', Booking_Date: '2025-06-03', Seat_No: '3C',  Status: 'Confirmed' },
  { Booking_ID: 'B004', Flight_ID: 'FL103', Passenger_ID: 'P004', Booking_Date: '2025-06-04', Seat_No: '22A', Status: 'Confirmed' },
  { Booking_ID: 'B005', Flight_ID: 'FL104', Passenger_ID: 'P005', Booking_Date: '2025-06-05', Seat_No: '7D',  Status: 'Confirmed' },
];

let crew = [
  { Crew_ID: 'C001', Name: 'Capt. Vikram Singh',  Position: 'Pilot',            Flight_ID: 'FL101' },
  { Crew_ID: 'C002', Name: 'Capt. Ananya Das',    Position: 'Co-Pilot',         Flight_ID: 'FL101' },
  { Crew_ID: 'C003', Name: 'Meena Iyer',          Position: 'Flight Attendant', Flight_ID: 'FL102' },
  { Crew_ID: 'C004', Name: 'Rohan Gupta',         Position: 'Engineer',         Flight_ID: 'FL103' },
  { Crew_ID: 'C005', Name: 'Capt. Nidhi Patel',   Position: 'Pilot',            Flight_ID: 'FL104' },
];

// ===================== ID COUNTERS =====================
let flightCounter  = 105;
let bookingCounter = 6;
let passengerCounter = 6;
let crewCounter    = 6;
let seatCounters   = {};

function getSeatNo(flightId) {
  if (!seatCounters[flightId]) {
    const booked = bookings.filter(b => b.Flight_ID === flightId && b.Status === 'Confirmed').length;
    seatCounters[flightId] = booked + 1;
  }
  const rows = ['A','B','C','D','E','F'];
  const n = seatCounters[flightId]++;
  return `${Math.ceil(n/6)}${rows[(n-1)%6]}`;
}

// ===================== HELPERS =====================
function getFlight(id)    { return flights.find(f => f.Flight_ID === id); }
function getAircraft(id)  { return aircraft.find(a => a.Aircraft_ID === id); }
function getPassenger(id) { return passengers.find(p => p.Passenger_ID === id); }

function statusBadge(s) {
  const map = {
    'Confirmed': 'badge-green',
    'Cancelled': 'badge-red',
    'On Time':   'badge-green',
    'Delayed':   'badge-orange',
    'Cancelled_flight': 'badge-red',
    'Pilot':           'badge-blue',
    'Co-Pilot':        'badge-blue',
    'Flight Attendant':'badge-green',
    'Engineer':        'badge-orange',
  };
  return `<span class="badge ${map[s] || 'badge-blue'}">${s}</span>`;
}

function fmt(dt) {
  if (!dt) return '—';
  const d = new Date(dt);
  return d.toLocaleString('en-IN', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit', hour12: true });
}

function showToast(msg, type='') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => { t.className = 'toast'; }, 3000);
}

// ===================== CLOCK =====================
function updateClock() {
  document.getElementById('clock').textContent = new Date().toLocaleTimeString('en-IN');
}
setInterval(updateClock, 1000);
updateClock();

// ===================== NAVIGATION =====================
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const mod = btn.dataset.module;
    document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
    document.getElementById(`module-${mod}`).classList.add('active');
    document.getElementById('page-title').textContent = btn.querySelector('span').textContent;
    renderModule(mod);
  });
});

function renderModule(mod) {
  switch(mod) {
    case 'dashboard':  renderDashboard();  break;
    case 'flights':    renderFlights();    break;
    case 'booking':    renderBookings();   break;
    case 'passengers': renderPassengers(); break;
    case 'crew':       renderCrew();       break;
    case 'admin':      renderAdmin();      break;
  }
}

// ===================== DASHBOARD =====================
function renderDashboard() {
  document.getElementById('stat-flights').textContent    = flights.length;
  document.getElementById('stat-bookings').textContent   = bookings.filter(b => b.Status === 'Confirmed').length;
  document.getElementById('stat-passengers').textContent = passengers.length;
  document.getElementById('stat-aircraft').textContent   = aircraft.length;

  // Bookings per flight
  const bt = document.getElementById('dash-bookings-table');
  bt.innerHTML = flights.map(f => {
    const ac = getAircraft(f.Aircraft_ID);
    const booked = bookings.filter(b => b.Flight_ID === f.Flight_ID && b.Status === 'Confirmed').length;
    const avail  = (ac ? ac.Capacity : 0) - booked;
    return `<tr>
      <td><b>${f.Flight_ID}</b></td>
      <td>${f.Source} → ${f.Destination}</td>
      <td>${booked}</td>
      <td>${statusBadge(avail > 0 ? 'Confirmed' : 'Cancelled')} ${avail}</td>
    </tr>`;
  }).join('');

  // Recent bookings
  const rt = document.getElementById('dash-recent-table');
  rt.innerHTML = [...bookings].reverse().slice(0, 6).map(b => {
    const p = getPassenger(b.Passenger_ID);
    const f = getFlight(b.Flight_ID);
    return `<tr>
      <td>${b.Booking_ID}</td>
      <td>${p ? p.Name : '—'}</td>
      <td>${f ? f.Source + ' → ' + f.Destination : '—'}</td>
      <td>${statusBadge(b.Status)}</td>
    </tr>`;
  }).join('');
}

// ===================== FLIGHTS =====================
function renderFlights() {
  const tb = document.getElementById('flights-table');
  tb.innerHTML = flights.map(f => {
    const ac = getAircraft(f.Aircraft_ID);
    return `<tr>
      <td><b>${f.Flight_ID}</b></td>
      <td>${f.Aircraft_ID} <small style="color:var(--muted)">(${ac ? ac.Model : ''})</small></td>
      <td>${f.Source}</td>
      <td>${f.Destination}</td>
      <td>${fmt(f.Departure_Time)}</td>
      <td>${fmt(f.Arrival_Time)}</td>
      <td>${statusBadge(f.Status)}</td>
      <td>
        <button class="btn-warn" onclick="toggleFlightStatus('${f.Flight_ID}')"><i class="fas fa-sync-alt"></i> Toggle</button>
        <button class="btn-danger" style="margin-left:4px" onclick="deleteFlight('${f.Flight_ID}')"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

function toggleFlightStatus(id) {
  const f = getFlight(id);
  const cycle = { 'On Time': 'Delayed', 'Delayed': 'Cancelled', 'Cancelled': 'On Time' };
  f.Status = cycle[f.Status] || 'On Time';
  renderFlights();
  showToast(`Flight ${id} status → ${f.Status}`);
}

function deleteFlight(id) {
  if (!confirm(`Delete flight ${id}? This will also remove its bookings.`)) return;
  flights = flights.filter(f => f.Flight_ID !== id);
  bookings = bookings.filter(b => b.Flight_ID !== id);
  renderFlights();
  showToast(`Flight ${id} deleted.`, 'error');
}

function addFlight() {
  const ac  = document.getElementById('f-aircraft').value;
  const src = document.getElementById('f-source').value.trim();
  const dst = document.getElementById('f-dest').value.trim();
  const dep = document.getElementById('f-dep').value;
  const arr = document.getElementById('f-arr').value;
  const st  = document.getElementById('f-status').value;
  if (!ac || !src || !dst || !dep || !arr) { showToast('Please fill all fields.', 'error'); return; }
  if (arr <= dep) { showToast('Arrival must be after departure.', 'error'); return; }
  const id = `FL${flightCounter++}`;
  flights.push({ Flight_ID: id, Aircraft_ID: ac, Source: src, Destination: dst, Departure_Time: dep, Arrival_Time: arr, Status: st });
  closeModal('modal-add-flight');
  renderFlights();
  showToast(`Flight ${id} added successfully!`);
}

// ===================== BOOKINGS =====================
function renderBookings() {
  const tb = document.getElementById('bookings-table');
  tb.innerHTML = [...bookings].reverse().map(b => {
    const p = getPassenger(b.Passenger_ID);
    const f = getFlight(b.Flight_ID);
    return `<tr>
      <td><b>${b.Booking_ID}</b></td>
      <td>${p ? p.Name : '—'}</td>
      <td>${b.Flight_ID}</td>
      <td>${f ? f.Source + ' → ' + f.Destination : '—'}</td>
      <td>${b.Seat_No}</td>
      <td>${b.Booking_Date}</td>
      <td>${statusBadge(b.Status)}</td>
      <td>
        ${b.Status === 'Confirmed'
          ? `<button class="btn-danger" onclick="cancelBooking('${b.Booking_ID}')"><i class="fas fa-times"></i> Cancel</button>`
          : `<span style="color:var(--muted);font-size:0.75rem">Cancelled</span>`}
      </td>
    </tr>`;
  }).join('');
}

function cancelBooking(id) {
  const b = bookings.find(x => x.Booking_ID === id);
  if (!b) return;
  b.Status = 'Cancelled';
  renderBookings();
  renderDashboard();
  showToast(`Booking ${id} cancelled.`, 'error');
}

function addBooking() {
  const fid   = document.getElementById('b-flight').value;
  const name  = document.getElementById('b-name').value.trim();
  const gender= document.getElementById('b-gender').value;
  const age   = parseInt(document.getElementById('b-age').value);
  const cont  = document.getElementById('b-contact').value.trim();
  const email = document.getElementById('b-email').value.trim();

  if (!fid || !name || !age || !cont || !email) { showToast('Please fill all fields.', 'error'); return; }

  // Check capacity
  const f  = getFlight(fid);
  const ac = f ? getAircraft(f.Aircraft_ID) : null;
  if (ac) {
    const booked = bookings.filter(b => b.Flight_ID === fid && b.Status === 'Confirmed').length;
    if (booked >= ac.Capacity) { showToast('Flight is fully booked!', 'error'); return; }
  }

  // Add or find passenger
  let pax = passengers.find(p => p.Email.toLowerCase() === email.toLowerCase());
  if (!pax) {
    pax = { Passenger_ID: `P${String(passengerCounter++).padStart(3,'0')}`, Name: name, Gender: gender, Age: age, Contact_No: cont, Email: email };
    passengers.push(pax);
  }

  const bid = `B${String(bookingCounter++).padStart(3,'0')}`;
  const today = new Date().toISOString().split('T')[0];
  const seat  = getSeatNo(fid);
  bookings.push({ Booking_ID: bid, Flight_ID: fid, Passenger_ID: pax.Passenger_ID, Booking_Date: today, Seat_No: seat, Status: 'Confirmed' });

  closeModal('modal-add-booking');
  renderBookings();
  renderDashboard();
  showToast(`Booking ${bid} confirmed! Seat: ${seat}`);
}

// ===================== PASSENGERS =====================
function renderPassengers() {
  const tb = document.getElementById('passengers-table');
  tb.innerHTML = passengers.map(p => {
    const count = bookings.filter(b => b.Passenger_ID === p.Passenger_ID && b.Status === 'Confirmed').length;
    return `<tr>
      <td><b>${p.Passenger_ID}</b></td>
      <td>${p.Name}</td>
      <td>${p.Gender === 'M' ? '♂ Male' : p.Gender === 'F' ? '♀ Female' : '⚧ Other'}</td>
      <td>${p.Age}</td>
      <td>${p.Contact_No}</td>
      <td>${p.Email}</td>
      <td>${statusBadge('Confirmed')} ${count}</td>
    </tr>`;
  }).join('');
}

// ===================== CREW =====================
function renderCrew() {
  const tb = document.getElementById('crew-table');
  tb.innerHTML = crew.map(c => {
    const f = getFlight(c.Flight_ID);
    return `<tr>
      <td><b>${c.Crew_ID}</b></td>
      <td>${c.Name}</td>
      <td>${statusBadge(c.Position)}</td>
      <td>${c.Flight_ID}</td>
      <td>${f ? f.Source + ' → ' + f.Destination : '—'}</td>
    </tr>`;
  }).join('');
}

function addCrew() {
  const name = document.getElementById('c-name').value.trim();
  const pos  = document.getElementById('c-position').value;
  const fid  = document.getElementById('c-flight').value;
  if (!name || !fid) { showToast('Please fill all fields.', 'error'); return; }
  const cid = `C${String(crewCounter++).padStart(3,'0')}`;
  crew.push({ Crew_ID: cid, Name: name, Position: pos, Flight_ID: fid });
  closeModal('modal-add-crew');
  renderCrew();
  showToast(`Crew ${cid} assigned to ${fid}!`);
}

// ===================== ADMIN =====================
function renderAdmin() {
  // Aircraft
  const at = document.getElementById('aircraft-table');
  at.innerHTML = aircraft.map(a =>
    `<tr><td><b>${a.Aircraft_ID}</b></td><td>${a.Model}</td><td>${a.Capacity}</td></tr>`
  ).join('');

  // Seat availability
  const st = document.getElementById('seat-avail-table');
  st.innerHTML = flights.map(f => {
    const ac = getAircraft(f.Aircraft_ID);
    const cap    = ac ? ac.Capacity : 0;
    const booked = bookings.filter(b => b.Flight_ID === f.Flight_ID && b.Status === 'Confirmed').length;
    const avail  = cap - booked;
    return `<tr>
      <td><b>${f.Flight_ID}</b></td>
      <td>${f.Source} → ${f.Destination}</td>
      <td>${cap}</td>
      <td>${booked}</td>
      <td>${statusBadge(avail > 0 ? 'Confirmed' : 'Cancelled')} ${avail}</td>
    </tr>`;
  }).join('');
}

// ===================== SQL DOWNLOAD =====================
function downloadSQL() {
  const sql = `-- ============================================
-- FLIGHT MANAGEMENT SYSTEM - Database Schema
-- DBMS Project 2025-26 | Team: Code & Query
-- ============================================

CREATE DATABASE IF NOT EXISTS flight_management;
USE flight_management;

-- TABLE: Aircraft
CREATE TABLE Aircraft (
    Aircraft_ID  VARCHAR(10) PRIMARY KEY,
    Model        VARCHAR(50) NOT NULL,
    Capacity     INT NOT NULL
);

-- TABLE: Flight
CREATE TABLE Flight (
    Flight_ID       VARCHAR(10) PRIMARY KEY,
    Aircraft_ID     VARCHAR(10) NOT NULL,
    Source          VARCHAR(50) NOT NULL,
    Destination     VARCHAR(50) NOT NULL,
    Departure_Time  DATETIME NOT NULL,
    Arrival_Time    DATETIME NOT NULL,
    Status          VARCHAR(20) DEFAULT 'On Time',
    FOREIGN KEY (Aircraft_ID) REFERENCES Aircraft(Aircraft_ID)
);

-- TABLE: Passenger
CREATE TABLE Passenger (
    Passenger_ID  VARCHAR(10) PRIMARY KEY,
    Name          VARCHAR(100) NOT NULL,
    Gender        CHAR(1),
    Age           INT,
    Contact_No    VARCHAR(15),
    Email         VARCHAR(100) UNIQUE
);

-- TABLE: Booking
CREATE TABLE Booking (
    Booking_ID    VARCHAR(10) PRIMARY KEY,
    Flight_ID     VARCHAR(10) NOT NULL,
    Passenger_ID  VARCHAR(10) NOT NULL,
    Booking_Date  DATE NOT NULL,
    Seat_No       VARCHAR(10),
    Status        VARCHAR(20) DEFAULT 'Confirmed',
    FOREIGN KEY (Flight_ID)    REFERENCES Flight(Flight_ID),
    FOREIGN KEY (Passenger_ID) REFERENCES Passenger(Passenger_ID)
);

-- TABLE: Crew
CREATE TABLE Crew (
    Crew_ID    VARCHAR(10) PRIMARY KEY,
    Name       VARCHAR(100) NOT NULL,
    Position   VARCHAR(50),
    Flight_ID  VARCHAR(10),
    FOREIGN KEY (Flight_ID) REFERENCES Flight(Flight_ID)
);

-- ============================================
-- SAMPLE DATA
-- ============================================

INSERT INTO Aircraft VALUES
('A001', 'Boeing 737', 180),
('A002', 'Airbus A320', 150),
('A003', 'Boeing 777', 300);

INSERT INTO Flight VALUES
('FL101','A001','Delhi','Mumbai','2025-06-10 08:00:00','2025-06-10 10:00:00','On Time'),
('FL102','A002','Hyderabad','Bangalore','2025-06-10 11:00:00','2025-06-10 12:15:00','On Time'),
('FL103','A003','Chennai','Delhi','2025-06-10 14:30:00','2025-06-10 17:00:00','Delayed'),
('FL104','A001','Kolkata','Pune','2025-06-11 06:00:00','2025-06-11 08:30:00','On Time');

INSERT INTO Passenger VALUES
('P001','Arjun Sharma','M',28,'+91 9876543210','arjun@example.com'),
('P002','Priya Reddy','F',24,'+91 9123456780','priya@example.com'),
('P003','Ravi Kumar','M',35,'+91 9012345678','ravi@example.com'),
('P004','Sneha Nair','F',30,'+91 9988776655','sneha@example.com'),
('P005','Kiran Bose','M',22,'+91 9871234560','kiran@example.com');

INSERT INTO Booking VALUES
('B001','FL101','P001','2025-06-01','12A','Confirmed'),
('B002','FL101','P002','2025-06-02','14B','Confirmed'),
('B003','FL102','P003','2025-06-03','3C','Confirmed'),
('B004','FL103','P004','2025-06-04','22A','Confirmed'),
('B005','FL104','P005','2025-06-05','7D','Confirmed');

INSERT INTO Crew VALUES
('C001','Capt. Vikram Singh','Pilot','FL101'),
('C002','Capt. Ananya Das','Co-Pilot','FL101'),
('C003','Meena Iyer','Flight Attendant','FL102'),
('C004','Rohan Gupta','Engineer','FL103'),
('C005','Capt. Nidhi Patel','Pilot','FL104');

-- ============================================
-- USEFUL QUERIES
-- ============================================

-- 1. Get all passengers on a flight
SELECT P.Name, B.Seat_No
FROM Passenger P
JOIN Booking B ON P.Passenger_ID = B.Passenger_ID
WHERE B.Flight_ID = 'FL101' AND B.Status = 'Confirmed';

-- 2. Count passengers per flight
SELECT F.Flight_ID, F.Source, F.Destination, COUNT(B.Booking_ID) AS Total_Passengers
FROM Flight F
LEFT JOIN Booking B ON F.Flight_ID = B.Flight_ID AND B.Status = 'Confirmed'
GROUP BY F.Flight_ID;

-- 3. Available seats per flight
SELECT F.Flight_ID, A.Capacity,
       COUNT(B.Booking_ID) AS Booked,
       A.Capacity - COUNT(B.Booking_ID) AS Available
FROM Flight F
JOIN Aircraft A ON F.Aircraft_ID = A.Aircraft_ID
LEFT JOIN Booking B ON F.Flight_ID = B.Flight_ID AND B.Status = 'Confirmed'
GROUP BY F.Flight_ID;

-- 4. All crew for a specific flight
SELECT Crew_ID, Name, Position
FROM Crew
WHERE Flight_ID = 'FL101';

-- 5. Passenger booking history
SELECT B.Booking_ID, F.Source, F.Destination, B.Seat_No, B.Status
FROM Booking B
JOIN Flight F ON B.Flight_ID = F.Flight_ID
WHERE B.Passenger_ID = 'P001';
`;

  const blob = new Blob([sql], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'schema.sql';
  a.click();
  showToast('schema.sql downloaded!');
}

// ===================== MODALS =====================
function openModal(id) {
  if (id === 'modal-add-flight') {
    const sel = document.getElementById('f-aircraft');
    sel.innerHTML = aircraft.map(a => `<option value="${a.Aircraft_ID}">${a.Aircraft_ID} – ${a.Model}</option>`).join('');
  }
  if (id === 'modal-add-booking') {
    const sel = document.getElementById('b-flight');
    sel.innerHTML = flights.filter(f => f.Status !== 'Cancelled').map(f =>
      `<option value="${f.Flight_ID}">${f.Flight_ID}: ${f.Source} → ${f.Destination}</option>`
    ).join('');
  }
  if (id === 'modal-add-crew') {
    const sel = document.getElementById('c-flight');
    sel.innerHTML = flights.map(f =>
      `<option value="${f.Flight_ID}">${f.Flight_ID}: ${f.Source} → ${f.Destination}</option>`
    ).join('');
  }
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// ===================== INIT =====================
renderDashboard();
