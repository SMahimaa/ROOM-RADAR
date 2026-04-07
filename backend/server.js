
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working");
});
const rooms = [
  {
    id: 101,
    floor: 1,
    building: "A",
    schedule: {
      Monday: {
        "8:30-10:00": "free"
      }
    }
  },
  {
    id: 102,
    floor: 1,
    building: "A",
    schedule: {
      Monday: {
        "8:30-10:00": "occupied"
      }
    }
  }
];

const faculty = [
  {
    name: "Dr Sharma",
    email: "sharma@college.com",
    phone: "9876543210",
    cabin: "A-12",
    timetable: {
      Monday: "Room 101",
      Tuesday: "Room 102"
    }
  },
  {
    name: "Prof Mehta",
    email: "mehta@college.com",
    phone: "9123456780",
    cabin: "B-05",
    timetable: {
      Monday: "Room 102"
    }
  }
];

const events = [
  {
    name: "Hackathon",
    room: "Auditorium",
    time: "2:00-5:00 PM",
    type: "ongoing"
  },
  {
    name: "Workshop",
    room: "Room 101",
    time: "10:00-12:00",
    type: "upcoming",
    register: "https://example.com"
  }
];

// SIMPLE TEST ROUTE
app.get("/test", (req, res) => {
  res.json({ message: "API working" });
});

app.get("/rooms", (req, res) => {
  res.json(rooms);
});

app.get("/rooms/filter", (req, res) => {
  const { day, floor, slot } = req.query;

  const filtered = rooms
    .map(room => {
      return {
        ...room,
        status: room.schedule?.[day]?.[slot] || "free"
      };
    })
    .filter(room => !floor || room.floor == floor);

  res.json(filtered);
});

app.get("/rooms/find", (req, res) => {
  const { day = "Monday", slot = "8:30-10:00" } = req.query;

  const freeRooms = rooms.filter(
    room => room.schedule?.[day]?.[slot] === "free"
  );

  if (freeRooms.length === 0) {
    return res.json({ message: "No rooms available" });
  }

  res.json(freeRooms[0]); // return first free room
});

app.get("/faculty", (req, res) => {
  res.json(faculty);
});

app.get("/faculty/:name", (req, res) => {
  const name = req.params.name.toLowerCase();

  const teacher = faculty.find(f =>
    f.name.toLowerCase().includes(name)
  );

  if (!teacher) {
    return res.json({ message: "Faculty not found" });
  }

  res.json(teacher);
});

app.get("/events", (req, res) => {
  res.json(events);
});

app.get("/events/:type", (req, res) => {
  const type = req.params.type;

  const filtered = events.filter(e => e.type === type);

  res.json(filtered);
});

app.post("/chat", (req, res) => {
  const msg = req.body.message.toLowerCase();

  if (msg.includes("room")) {
    return res.json({ reply: "Use 'Find Me a Room' feature to get free rooms." });
  }

  if (msg.includes("faculty")) {
    return res.json({ reply: "Search faculty in Faculty section." });
  }

  if (msg.includes("event")) {
    return res.json({ reply: "Check Events tab for ongoing and upcoming events." });
  }

  res.json({ reply: "Sorry, I didn’t understand. Try asking about rooms, faculty, or events." });
});

app.get("/chat-test", (req, res) => {
  res.json({ reply: "Chatbot working" });
});
app.get("/rooms/best", (req, res) => {
  const { day = "Monday", slot = "8:30-10:00" } = req.query;
  const freeRooms = rooms
      .filter(r => r.schedule?.[day]?.[slot] === "free")
      .sort((a,b) => a.floor - b.floor); // simple logic
  res.json(freeRooms[0] || { message: "No rooms available" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});