const express = require("express");
const app = express();
app.use(express.json());

const PORT = 3000;

const seats = {};
const TOTAL_SEATS = 10;
for (let i = 1; i <= TOTAL_SEATS; i++) {
  seats[i] = { status: "available", lockedBy: null, lockTime: null };
}

const LOCK_TIMEOUT = 60 * 1000;

function releaseExpiredLocks() {
  const now = Date.now();
  for (const seatId in seats) {
    const seat = seats[seatId];
    if (seat.status === "locked" && now - seat.lockTime > LOCK_TIMEOUT) {
      seat.status = "available";
      seat.lockedBy = null;
      seat.lockTime = null;
      console.log(`Seat ${seatId} lock expired and released.`);
    }
  }
}

setInterval(releaseExpiredLocks, 10 * 1000);

app.get("/seats", (req, res) => {
  res.json(seats);
});

app.post("/lock", (req, res) => {
  const { seatId, userId } = req.body;

  if (!seats[seatId]) return res.status(404).json({ message: "Seat does not exist" });

  const seat = seats[seatId];
  if (seat.status === "booked") return res.status(400).json({ message: "Seat already booked" });
  if (seat.status === "locked") return res.status(400).json({ message: "Seat already locked" });

  seat.status = "locked";
  seat.lockedBy = userId;
  seat.lockTime = Date.now();

  res.json({ message: `Seat ${seatId} locked successfully for user ${userId}` });
});

app.post("/confirm", (req, res) => {
  const { seatId, userId } = req.body;

  if (!seats[seatId]) return res.status(404).json({ message: "Seat does not exist" });

  const seat = seats[seatId];
  if (seat.status !== "locked" || seat.lockedBy !== userId) {
    return res.status(400).json({ message: "Seat is not locked by you or lock expired" });
  }

  seat.status = "booked";
  seat.lockedBy = null;
  seat.lockTime = null;

  res.json({ message: `Seat ${seatId} booked successfully for user ${userId}` });
});

app.listen(PORT, () => {
  console.log(`Ticket booking server running at http://localhost:${PORT}`);
});
