require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendBookingSms } = require("./services/msg91Service");

const app = express();
const PORT = process.env.PORT || 5000;

// -------------------- MIDDLEWARE --------------------

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://kisan-setu-blush.vercel.app",
    ],
  })
);

app.use(express.json());

// -------------------- DATABASE CONNECTION --------------------

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "kisansetu",
  port: Number(process.env.DB_PORT || 3306),

  ssl: process.env.DB_SSL === "true"
    ? { minVersion: "TLSv1.2" }
    : undefined,

  waitForConnections: true,
  connectionLimit: 10,
});
// -------------------- BASIC ROUTES --------------------

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the KisanSetu API!" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "running", project: "KisanSetu" });
});

app.get("/api/db-status", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "connected", database: "kisansetu" });
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(503).json({
      status: "disconnected",
      message: "Check your MySQL service and database configuration.",
    });
  }
});

// -------------------- PROCUREMENT CENTRES --------------------

app.get("/api/centres", async (req, res) => {
  try {
    const [centres] = await db.query(
      `SELECT *
       FROM procurement_centres
       WHERE is_active = TRUE
       ORDER BY name`
    );

    res.json(centres);
  } catch (error) {
    console.error("Error fetching centres:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch procurement centres.",
    });
  }
});

// -------------------- AVAILABLE SLOTS --------------------

app.get("/api/slots", async (req, res) => {
  try {
    const [slots] = await db.execute(
      `SELECT
         ps.id,
         ps.centre_id,
         pc.name AS centre_name,
         pc.district,
         ps.crop_type,
         ps.slot_date,
         ps.start_time,
         ps.end_time,
         ps.capacity_quintals,
         ps.booked_quintals,
         (ps.capacity_quintals - ps.booked_quintals)
           AS available_quintals,
         ps.status
       FROM procurement_slots ps
       JOIN procurement_centres pc
         ON ps.centre_id = pc.id
       WHERE ps.status = 'open'
         AND ps.slot_date >= CURDATE()
         AND pc.is_active = TRUE
       ORDER BY ps.slot_date, ps.start_time`
    );

    res.json({
      success: true,
      count: slots.length,
      slots,
    });
  } catch (error) {
    console.error("Error fetching procurement slots:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch procurement slots.",
    });
  }
});

// -------------------- FARMER REGISTRATION --------------------

app.post("/api/auth/register", async (req, res) => {
  try {
    const { full_name, phone, password } = req.body;

    if (
      typeof full_name !== "string" ||
      typeof phone !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and password are required.",
      });
    }

    const name = full_name.trim();
    const cleanPhone = phone.trim();

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 100 characters.",
      });
    }

    if (!/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid phone number.",
      });
    }

    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        success: false,
        message: "Password must be 8–72 characters long.",
      });
    }

    const [existing] = await db.execute(
      "SELECT id FROM farmers WHERE phone = ?",
      [cleanPhone]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "This phone number is already registered.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await db.execute(
      `INSERT INTO farmers (full_name, phone, password_hash)
       VALUES (?, ?, ?)`,
      [name, cleanPhone, passwordHash]
    );

    res.status(201).json({
      success: true,
      message: "Farmer registered successfully.",
      farmer: {
        id: result.insertId,
        full_name: name,
        phone: cleanPhone,
      },
    });
  } catch (error) {
    console.error("Registration error:", error.code || error.message);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "This phone number is already registered.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Unable to register farmer right now.",
    });
  }
});

// -------------------- FARMER LOGIN --------------------

app.post("/api/auth/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (
      typeof phone !== "string" ||
      typeof password !== "string" ||
      !phone.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone and password are required.",
      });
    }

    if (phone.length > 16 || password.length > 72) {
      return res.status(400).json({
        success: false,
        message: "Invalid login details.",
      });
    }

    const [farmers] = await db.execute(
      `SELECT id, full_name, phone, password_hash
       FROM farmers
       WHERE phone = ?
       LIMIT 1`,
      [phone.trim()]
    );

    if (farmers.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    const farmer = farmers[0];

    const passwordMatches = await bcrypt.compare(
      password,
      farmer.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      { farmerId: farmer.id, role: "farmer" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      success: true,
      message: "Login successful.",
      token,
      farmer: {
        id: farmer.id,
        full_name: farmer.full_name,
        phone: farmer.phone,
      },
    });
  } catch (error) {
    console.error("Farmer login error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to log in right now.",
    });
  }
});

// -------------------- STAFF LOGIN --------------------

app.post("/api/staff/auth/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (
      typeof phone !== "string" ||
      typeof password !== "string" ||
      !phone.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone and password are required.",
      });
    }

    const [staffMembers] = await db.execute(
      `SELECT
         s.id,
         s.full_name,
         s.phone,
         s.password_hash,
         s.centre_id,
         s.role,
         s.is_active,
         pc.name AS centre_name,
         pc.is_active AS centre_is_active
       FROM staff s
       JOIN procurement_centres pc
         ON s.centre_id = pc.id
       WHERE s.phone = ?
       LIMIT 1`,
      [phone.trim()]
    );

    if (staffMembers.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    const staff = staffMembers[0];

    if (!staff.is_active || !staff.centre_is_active) {
      return res.status(403).json({
        success: false,
        message: "Staff account or procurement centre is inactive.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      staff.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      {
        staffId: staff.id,
        centreId: staff.centre_id,
        role: staff.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      success: true,
      message: "Staff login successful.",
      token,
      staff: {
        id: staff.id,
        full_name: staff.full_name,
        phone: staff.phone,
        centre_id: staff.centre_id,
        centre_name: staff.centre_name,
        role: staff.role,
      },
    });
  } catch (error) {
    console.error("Staff login error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to log in right now.",
    });
  }
});

// -------------------- FARMER AUTHENTICATION --------------------

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Please log in.",
    });
  }

  let decoded;

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    decoded = jwt.verify(
      authHeader.slice("Bearer ".length),
      process.env.JWT_SECRET
    );
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please log in again.",
    });
  }

  if (decoded.role !== "farmer" || !decoded.farmerId) {
    return res.status(403).json({
      success: false,
      message: "Farmer access required.",
    });
  }

  req.farmerId = decoded.farmerId;
  return next();
}

// -------------------- STAFF AUTHENTICATION --------------------

async function authenticateStaffToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Staff login required.",
    });
  }

  let decoded;

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    decoded = jwt.verify(
      authHeader.slice("Bearer ".length),
      process.env.JWT_SECRET
    );
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired staff token.",
    });
  }

  if (
    !decoded.staffId ||
    !decoded.centreId ||
    !["staff", "manager"].includes(decoded.role)
  ) {
    return res.status(403).json({
      success: false,
      message: "Staff access required.",
    });
  }

  try {
    const [rows] = await db.execute(
      `SELECT
         s.id,
         s.centre_id,
         s.role,
         s.is_active,
         pc.is_active AS centre_is_active
       FROM staff s
       JOIN procurement_centres pc
         ON s.centre_id = pc.id
       WHERE s.id = ?
       LIMIT 1`,
      [decoded.staffId]
    );

    if (
      rows.length === 0 ||
      !rows[0].is_active ||
      !rows[0].centre_is_active ||
      Number(rows[0].centre_id) !== Number(decoded.centreId) ||
      rows[0].role !== decoded.role
    ) {
      return res.status(403).json({
        success: false,
        message: "Staff account is inactive or no longer authorized.",
      });
    }

    req.staffId = rows[0].id;
    req.centreId = rows[0].centre_id;
    req.staffRole = rows[0].role;

    return next();
  } catch (error) {
    console.error("Staff authentication error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to verify staff access right now.",
    });
  }
}

// -------------------- STAFF CENTRE BOOKINGS --------------------

app.get(
  "/api/staff/bookings",
  authenticateStaffToken,
  async (req, res) => {
    try {
      const [bookings] = await db.execute(
        `SELECT
           b.id,
           b.booking_reference,
           b.quantity_quintals,
           b.status,
           b.payment_status,
           b.created_at,
           f.full_name AS farmer_name,
           f.phone AS farmer_phone,
           ps.crop_type,
           ps.slot_date,
           ps.start_time,
           ps.end_time,
           pc.name AS centre_name,
           pc.district
         FROM bookings b
         JOIN farmers f
           ON b.farmer_id = f.id
         JOIN procurement_slots ps
           ON b.slot_id = ps.id
         JOIN procurement_centres pc
           ON ps.centre_id = pc.id
         WHERE ps.centre_id = ?
         ORDER BY ps.slot_date ASC, ps.start_time ASC, b.created_at DESC`,
        [req.centreId]
      );

      res.json({
        success: true,
        count: bookings.length,
        bookings,
      });
    } catch (error) {
      console.error("Staff bookings error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to fetch centre bookings.",
      });
    }
  }
);

// -------------------- UPDATE STAFF BOOKING STATUS --------------------

app.patch(
  "/api/staff/bookings/:id/status",
  authenticateStaffToken,
  async (req, res) => {
    let connection;
    let transactionStarted = false;

    try {
      const bookingId = Number(req.params.id);
      const { status: newStatus } = req.body;

      if (!Number.isInteger(bookingId) || bookingId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      const allowedStatuses = [
        "confirmed",
        "checked_in",
        "procurement_in_progress",
        "completed",
        "cancelled",
      ];

      if (
        typeof newStatus !== "string" ||
        !allowedStatuses.includes(newStatus)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status.",
        });
      }

      const allowedTransitions = {
        pending: ["confirmed", "cancelled"],
        confirmed: ["checked_in", "cancelled"],
        checked_in: ["procurement_in_progress"],
        procurement_in_progress: ["completed"],
        completed: [],
        cancelled: [],
      };

      connection = await db.getConnection();
      await connection.beginTransaction();
      transactionStarted = true;

      const [rows] = await connection.execute(
        `SELECT
           b.id,
           b.status,
           b.quantity_quintals,
           ps.id AS slot_id
         FROM bookings b
         JOIN procurement_slots ps
           ON b.slot_id = ps.id
         WHERE b.id = ?
           AND ps.centre_id = ?
         FOR UPDATE`,
        [bookingId, req.centreId]
      );

      if (rows.length === 0) {
        await connection.rollback();
        transactionStarted = false;

        return res.status(404).json({
          success: false,
          message: "Booking not found for your centre.",
        });
      }

      const booking = rows[0];
      const currentStatus = booking.status;
      const validNextStatuses =
        allowedTransitions[currentStatus] || [];

      if (!validNextStatuses.includes(newStatus)) {
        await connection.rollback();
        transactionStarted = false;

        return res.status(409).json({
          success: false,
          message: `Cannot change booking status from ${currentStatus} to ${newStatus}.`,
        });
      }

      if (newStatus === "cancelled") {
        await connection.execute(
          `UPDATE procurement_slots
           SET booked_quintals = GREATEST(
             0,
             booked_quintals - ?
           )
           WHERE id = ?`,
          [booking.quantity_quintals, booking.slot_id]
        );
      }

      await connection.execute(
        `UPDATE bookings SET status = ? WHERE id = ?`,
        [newStatus, bookingId]
      );

      const [farmerRows] = await connection.execute(
        `SELECT b.farmer_id, b.booking_reference, f.phone
         FROM bookings b JOIN farmers f ON f.id = b.farmer_id
         WHERE b.id = ?`,
        [bookingId]
      );
      let smsDetails = null;
      if (farmerRows.length) {
        const statusLabel = newStatus.replaceAll("_", " ");
        await connection.execute(
          "INSERT INTO farmer_notifications (farmer_id, booking_id, notification_type, title, message) VALUES (?, ?, 'booking_status', 'Booking status updated', ?)",
          [farmerRows[0].farmer_id, bookingId, `Your booking ${farmerRows[0].booking_reference || "#" + bookingId} is now ${statusLabel}.`]
        );
        smsDetails = { phone: farmerRows[0].phone, bookingReference: farmerRows[0].booking_reference || String(bookingId), status: statusLabel };
      }

      await connection.commit();
      transactionStarted = false;

      if (smsDetails) {
        void sendBookingSms(smsDetails).catch((smsError) => {
          console.error("Booking status SMS failed:", smsError.message);
        });
      }

      return res.json({
        success: true,
        message: "Booking status updated successfully.",
        booking: {
          id: bookingId,
          status: newStatus,
        },
      });
    } catch (error) {
      if (connection && transactionStarted) {
        try {
          await connection.rollback();
        } catch (rollbackError) {
          console.error(
            "Staff status rollback error:",
            rollbackError.message
          );
        }
      }

      console.error("Staff status update error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to update booking status.",
      });
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }
);

// -------------------- CREATE A BOOKING --------------------

app.post("/api/bookings", authenticateToken, async (req, res) => {
  let connection;

  try {
    const slotId = Number(req.body.slot_id);
    const quantity = Number(req.body.quantity_quintals);

    if (
      !Number.isInteger(slotId) ||
      slotId <= 0 ||
      !Number.isFinite(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid slot and quantity greater than zero.",
      });
    }

    connection = await db.getConnection();
    await connection.beginTransaction();

    const [slots] = await connection.execute(
      `SELECT id, capacity_quintals, booked_quintals, status, slot_date
       FROM procurement_slots
       WHERE id = ?
       FOR UPDATE`,
      [slotId]
    );

    if (slots.length === 0) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        message: "Procurement slot not found.",
      });
    }

    const slot = slots[0];

    const remaining =
      Number(slot.capacity_quintals) - Number(slot.booked_quintals);

    const slotDate = new Date(slot.slot_date)
      .toISOString()
      .slice(0, 10);

    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    if (
      slot.status !== "open" ||
      slotDate < today ||
      quantity > remaining
    ) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: "This slot is unavailable or has insufficient capacity.",
      });
    }

    const bookingReference =
      "KS" + Date.now() + Math.floor(Math.random() * 1000);

    const [result] = await connection.execute(
      `INSERT INTO bookings
       (booking_reference, farmer_id, slot_id, quantity_quintals)
       VALUES (?, ?, ?, ?)`,
      [bookingReference, req.farmerId, slotId, quantity]
    );

    await connection.execute(
      `UPDATE procurement_slots
       SET booked_quintals = booked_quintals + ?
       WHERE id = ?`,
      [quantity, slotId]
    );

    await connection.execute(
      "INSERT INTO farmer_notifications (farmer_id, booking_id, notification_type, title, message) VALUES (?, ?, 'booking_created', 'Booking received', ?)",
      [req.farmerId, result.insertId, `Your booking ${bookingReference} has been received and is awaiting confirmation.`]
    );
    const [farmerRows] = await connection.execute(
      "SELECT phone FROM farmers WHERE id = ? LIMIT 1", [req.farmerId]
    );
    const smsPhone = farmerRows.length ? farmerRows[0].phone : null;

    await connection.commit();

    if (smsPhone) {
      void sendBookingSms({ phone: smsPhone, bookingReference, status: "received and awaiting confirmation" })
        .catch((smsError) => console.error("Booking creation SMS failed:", smsError.message));
    }

    res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking: {
        id: result.insertId,
        booking_reference: bookingReference,
        slot_id: slotId,
        quantity_quintals: quantity,
        status: "pending",
      },
    });
  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Booking creation error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to create booking right now.",
    });
  } finally {
    if (connection) connection.release();
  }
});

// -------------------- VIEW MY BOOKINGS --------------------

app.get("/api/bookings", authenticateToken, async (req, res) => {
  try {
    const [bookings] = await db.execute(
      `SELECT
         b.id,
         b.booking_reference,
         b.quantity_quintals,
         b.status,
         b.payment_status,
         b.created_at,
         ps.crop_type,
         ps.slot_date,
         ps.start_time,
         ps.end_time,
         pc.name AS centre_name,
         pc.district
       FROM bookings b
       JOIN procurement_slots ps ON b.slot_id = ps.id
       JOIN procurement_centres pc ON ps.centre_id = pc.id
       WHERE b.farmer_id = ?
       ORDER BY b.created_at DESC`,
      [req.farmerId]
    );

    res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Fetch bookings error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch your bookings right now.",
    });
  }
});

// -------------------- CANCEL A BOOKING --------------------

app.patch(
  "/api/bookings/:id/cancel",
  authenticateToken,
  async (req, res) => {
    let connection;

    try {
      const bookingId = Number(req.params.id);

      if (!Number.isInteger(bookingId) || bookingId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      connection = await db.getConnection();
      await connection.beginTransaction();

      const [bookings] = await connection.execute(
        `SELECT id, farmer_id, slot_id, quantity_quintals, status
         FROM bookings
         WHERE id = ? AND farmer_id = ?
         FOR UPDATE`,
        [bookingId, req.farmerId]
      );

      if (bookings.length === 0) {
        await connection.rollback();
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      const booking = bookings[0];

      if (!["pending", "confirmed"].includes(booking.status)) {
        await connection.rollback();
        return res.status(409).json({
          success: false,
          message: "Only pending or confirmed bookings can be cancelled.",
        });
      }

      const [slots] = await connection.execute(
        `SELECT id FROM procurement_slots WHERE id = ? FOR UPDATE`,
        [booking.slot_id]
      );

      if (slots.length === 0) {
        await connection.rollback();
        return res.status(404).json({
          success: false,
          message: "The associated procurement slot was not found.",
        });
      }

      await connection.execute(
        `UPDATE bookings
         SET status = 'cancelled'
         WHERE id = ? AND farmer_id = ?`,
        [bookingId, req.farmerId]
      );

      await connection.execute(
        `UPDATE procurement_slots
         SET booked_quintals = GREATEST(0, booked_quintals - ?)
         WHERE id = ?`,
        [booking.quantity_quintals, booking.slot_id]
      );

      await connection.commit();

      res.json({
        success: true,
        message: "Booking cancelled successfully.",
        booking: { id: booking.id, status: "cancelled" },
      });
    } catch (error) {
      if (connection) await connection.rollback();

      console.error("Booking cancellation error:", error.message);
      res.status(500).json({
        success: false,
        message: "Unable to cancel booking right now.",
      });
    } finally {
      if (connection) connection.release();
    }
  }
);

// -------------------- FARMER PROFILE --------------------

app.get("/api/farmers/me", authenticateToken, async (req, res) => {
  try {
    const [farmers] = await db.execute(
      `SELECT id, full_name, phone, preferred_language, village, district, state, pincode, address, created_at
       FROM farmers
       WHERE id = ?`,
      [req.farmerId]
    );

    if (farmers.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Farmer account not found.",
      });
    }

    res.json({
      success: true,
      message: "Farmer profile retrieved successfully.",
      farmer: farmers[0],
    });
  } catch (error) {
    console.error("Profile error:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not retrieve farmer profile.",
    });
  }
});

// -------------------- MANAGER SLOT MANAGEMENT --------------------

// List all slots for the manager's assigned centre

app.get(
  "/api/manager/slots",
  authenticateStaffToken,
  async (req, res) => {
    if (req.staffRole !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Manager access required.",
      });
    }

    try {
      const [slots] = await db.execute(
        `SELECT
           id,
           centre_id,
           crop_type,
           slot_date,
           start_time,
           end_time,
           capacity_quintals,
           booked_quintals,
           capacity_quintals - booked_quintals AS available_quintals,
           status
         FROM procurement_slots
         WHERE centre_id = ?
         ORDER BY slot_date DESC, start_time`,
        [req.centreId]
      );

      return res.json({ success: true, slots });
    } catch (error) {
      console.error("Manager slots error:", error.message);
      return res.status(500).json({
        success: false,
        message: "Unable to fetch slots.",
      });
    }
  }
);

// Create a new procurement slot

app.post(
  "/api/manager/slots",
  authenticateStaffToken,
  async (req, res) => {
    if (req.staffRole !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Manager access required.",
      });
    }

    const {
      crop_type,
      slot_date,
      start_time,
      end_time,
      capacity_quintals,
    } = req.body;

    const crop = typeof crop_type === "string" ? crop_type.trim() : "";
    const capacity = Number(capacity_quintals);
    const timePattern = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

    if (
      !crop ||
      crop.length > 50 ||
      typeof slot_date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(slot_date) ||
      typeof start_time !== "string" ||
      !timePattern.test(start_time) ||
      typeof end_time !== "string" ||
      !timePattern.test(end_time) ||
      start_time >= end_time ||
      !Number.isFinite(capacity) ||
      capacity <= 0 ||
      capacity > 10000000
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid crop, date, times and positive capacity.",
      });
    }

    try {
      const [centres] = await db.execute(
        `SELECT id
         FROM procurement_centres
         WHERE id = ? AND is_active = TRUE`,
        [req.centreId]
      );

      if (centres.length === 0) {
        return res.status(403).json({
          success: false,
          message: "Your procurement centre is inactive.",
        });
      }

      // Prevent overlapping slots at the same centre.
      const [overlaps] = await db.execute(
        `SELECT id
         FROM procurement_slots
         WHERE centre_id = ?
           AND slot_date = ?
           AND status <> 'cancelled'
           AND start_time < ?
           AND end_time > ?
         LIMIT 1`,
        [req.centreId, slot_date, end_time, start_time]
      );

      if (overlaps.length > 0) {
        return res.status(409).json({
          success: false,
          message: "This time overlaps another slot at your centre.",
        });
      }

      const [result] = await db.execute(
        `INSERT INTO procurement_slots
          (centre_id, crop_type, slot_date, start_time, end_time,
           capacity_quintals, booked_quintals, status)
         VALUES (?, ?, ?, ?, ?, ?, 0, 'open')`,
        [
          req.centreId,
          crop,
          slot_date,
          start_time,
          end_time,
          capacity,
        ]
      );

      return res.status(201).json({
        success: true,
        message: "Procurement slot created successfully.",
        slotId: result.insertId,
      });
    } catch (error) {
      console.error("Create slot error:", error.message);
      return res.status(500).json({
        success: false,
        message: "Unable to create slot.",
      });
    }
  }
);

// Open or close an existing slot

app.patch(
  "/api/manager/slots/:id/status",
  authenticateStaffToken,
  async (req, res) => {
    if (req.staffRole !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Manager access required.",
      });
    }

    const slotId = Number(req.params.id);
    const { status } = req.body;

    if (
      !Number.isInteger(slotId) ||
      slotId <= 0 ||
      !["open", "closed"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Choose a valid slot and status.",
      });
    }

    try {
      const [result] = await db.execute(
        `UPDATE procurement_slots
         SET status = ?
         WHERE id = ?
           AND centre_id = ?
           AND status IN ('open', 'closed')`,
        [status, slotId, req.centreId]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Slot not found or cannot be changed.",
        });
      }

      return res.json({
        success: true,
        message: `Slot ${status} successfully.`,
      });
    } catch (error) {
      console.error("Update slot status error:", error.message);
      return res.status(500).json({
        success: false,
        message: "Unable to update slot status.",
      });
    }
  }
);

// -------------------- MANAGER BOOKING OVERVIEW --------------------

app.get(
  "/api/manager/bookings",
  authenticateStaffToken,
  async (req, res) => {
    if (req.staffRole !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Manager access required.",
      });
    }

    try {
      const { date, crop, status, payment_status } = req.query;

      const allowedStatuses = [
        "pending",
        "confirmed",
        "checked_in",
        "procurement_in_progress",
        "completed",
        "cancelled",
      ];

      const allowedPaymentStatuses = [
        "unpaid",
        "processing",
        "paid",
      ];

      if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status.",
        });
      }

      if (
        payment_status &&
        !allowedPaymentStatuses.includes(payment_status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment status.",
        });
      }

      if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date. Use YYYY-MM-DD.",
        });
      }

      const cleanCrop = typeof crop === "string" ? crop.trim() : "";

      if (cleanCrop.length > 50) {
        return res.status(400).json({
          success: false,
          message: "Invalid crop name.",
        });
      }

      let query = `
        SELECT
          b.id AS booking_id,
          b.booking_reference,
          f.full_name AS farmer_name,
          f.phone AS farmer_phone,
          ps.crop_type,
          ps.slot_date,
          ps.start_time,
          ps.end_time,
          b.quantity_quintals,
          b.status,
          b.payment_status,
          b.created_at
        FROM bookings b
        INNER JOIN farmers f ON b.farmer_id = f.id
        INNER JOIN procurement_slots ps ON b.slot_id = ps.id
        WHERE ps.centre_id = ?
      `;

      const values = [req.centreId];

      if (date) {
        query += " AND ps.slot_date = ?";
        values.push(date);
      }

      if (cleanCrop) {
        query += " AND ps.crop_type = ?";
        values.push(cleanCrop);
      }

      if (status) {
        query += " AND b.status = ?";
        values.push(status);
      }

      if (payment_status) {
        query += " AND b.payment_status = ?";
        values.push(payment_status);
      }

      query += `
        ORDER BY
          ps.slot_date DESC,
          ps.start_time ASC,
          b.created_at DESC
      `;

      const [bookings] = await db.execute(query, values);

      return res.json({
        success: true,
        count: bookings.length,
        bookings,
      });
    } catch (error) {
      console.error("Manager bookings error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch manager bookings.",
      });
    }
  }
);





// -------------------- FARMER PROFILE MANAGEMENT --------------------

app.put("/api/farmers/me", authenticateToken, async (req, res) => {
  try {
    const fields = ["full_name", "preferred_language", "village", "district", "state", "pincode", "address"];
    const values = fields.map((field) => req.body[field] === undefined ? null : String(req.body[field]).trim());
    const [current] = await db.execute("SELECT id FROM farmers WHERE id = ? LIMIT 1", [req.farmerId]);
    if (!current.length) return res.status(404).json({ success: false, message: "Farmer account not found." });

    const [nameRows] = await db.execute("SELECT full_name FROM farmers WHERE id = ?", [req.farmerId]);
    const name = req.body.full_name === undefined ? nameRows[0].full_name : String(req.body.full_name).trim();
    if (name.length < 2 || name.length > 100) return res.status(400).json({ success: false, message: "Name must be between 2 and 100 characters." });
    const language = req.body.preferred_language === undefined ? null : req.body.preferred_language;
    if (language && !["en", "hi"].includes(language)) return res.status(400).json({ success: false, message: "Choose a supported language." });
    const pincode = req.body.pincode === undefined ? null : String(req.body.pincode).trim();
    if (pincode && !/^\\d{6}$/.test(pincode)) return res.status(400).json({ success: false, message: "Enter a valid 6-digit PIN code." });

    await db.execute(
      `UPDATE farmers SET full_name = ?, preferred_language = COALESCE(?, preferred_language),
       village = ?, district = ?, state = ?, pincode = ?, address = ? WHERE id = ?`,
      [name, language, req.body.village ?? null, req.body.district ?? null, req.body.state ?? null, pincode, req.body.address ?? null, req.farmerId]
    );
    const [farmers] = await db.execute(
      "SELECT id, full_name, phone, preferred_language, village, district, state, pincode, address, created_at FROM farmers WHERE id = ?",
      [req.farmerId]
    );
    return res.json({ success: true, farmer: farmers[0] });
  } catch (error) {
    console.error("Update farmer profile error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update farmer profile." });
  }
});

app.get("/api/farmers/me/documents", authenticateToken, async (req, res) => {
  try {
    const [documents] = await db.execute(
      "SELECT id, document_type, display_name, verification_status, consent_confirmed, notes, created_at, updated_at FROM farmer_documents WHERE farmer_id = ? ORDER BY created_at DESC",
      [req.farmerId]
    );
    return res.json({ success: true, documents });
  } catch (error) {
    console.error("Farmer documents error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to load document records." });
  }
});

app.post("/api/farmers/me/documents", authenticateToken, async (req, res) => {
  try {
    const allowedTypes = ["land_record", "bank_proof", "identity_verified_offline", "other"];
    const { document_type, display_name, consent_confirmed, notes } = req.body;
    const name = typeof display_name === "string" ? display_name.trim() : "";
    if (!allowedTypes.includes(document_type) || name.length < 2 || name.length > 120 || consent_confirmed !== true) {
      return res.status(400).json({ success: false, message: "Choose a document type, enter a name, and confirm your consent." });
    }
    const [result] = await db.execute(
      "INSERT INTO farmer_documents (farmer_id, document_type, display_name, consent_confirmed, notes) VALUES (?, ?, ?, TRUE, ?)",
      [req.farmerId, document_type, name, typeof notes === "string" ? notes.trim().slice(0, 255) : null]
    );
    return res.status(201).json({ success: true, documentId: result.insertId, message: "Document record added. This does not upload or store the document file." });
  } catch (error) {
    console.error("Add farmer document record error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to add document record." });
  }
});

// -------------------- MANAGER SLOT EDITING AND REPORTS --------------------

app.put("/api/manager/slots/:id", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  const slotId = Number(req.params.id);
  const { crop_type, slot_date, start_time, end_time, capacity_quintals } = req.body;
  const capacity = Number(capacity_quintals);
  if (!Number.isInteger(slotId) || slotId <= 0 || typeof crop_type !== "string" || !crop_type.trim() ||
      typeof slot_date !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(slot_date) ||
      typeof start_time !== "string" || !/^([01]\\d|2[0-3]):[0-5]\\d$/.test(start_time) ||
      typeof end_time !== "string" || !/^([01]\\d|2[0-3]):[0-5]\\d$/.test(end_time) ||
      start_time >= end_time || !Number.isFinite(capacity) || capacity <= 0) {
    return res.status(400).json({ success: false, message: "Enter valid slot details." });
  }
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [slots] = await connection.execute("SELECT id, booked_quintals FROM procurement_slots WHERE id = ? AND centre_id = ? FOR UPDATE", [slotId, req.centreId]);
    if (!slots.length) { await connection.rollback(); return res.status(404).json({ success: false, message: "Slot not found." }); }
    if (capacity < Number(slots[0].booked_quintals)) { await connection.rollback(); return res.status(409).json({ success: false, message: "Capacity cannot be lower than the quantity already booked." }); }
    const [overlaps] = await connection.execute(
      "SELECT id FROM procurement_slots WHERE centre_id = ? AND slot_date = ? AND id <> ? AND status <> 'cancelled' AND start_time < ? AND end_time > ? LIMIT 1",
      [req.centreId, slot_date, slotId, end_time, start_time]
    );
    if (overlaps.length) { await connection.rollback(); return res.status(409).json({ success: false, message: "This time overlaps another slot at your centre." }); }
    await connection.execute(
      "UPDATE procurement_slots SET crop_type = ?, slot_date = ?, start_time = ?, end_time = ?, capacity_quintals = ? WHERE id = ? AND centre_id = ?",
      [crop_type.trim(), slot_date, start_time, end_time, capacity, slotId, req.centreId]
    );
    await connection.commit();
    return res.json({ success: true, message: "Slot updated successfully." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Manager slot edit error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update slot." });
  } finally { if (connection) connection.release(); }
});

app.delete("/api/manager/slots/:id", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  const slotId = Number(req.params.id);
  if (!Number.isInteger(slotId) || slotId <= 0) return res.status(400).json({ success: false, message: "Invalid slot ID." });
  try {
    const [result] = await db.execute(
      "UPDATE procurement_slots SET status = 'cancelled' WHERE id = ? AND centre_id = ? AND status IN ('open', 'closed') AND booked_quintals = 0",
      [slotId, req.centreId]
    );
    if (!result.affectedRows) return res.status(409).json({ success: false, message: "Only unbooked open or closed slots can be cancelled. Slots with bookings must be handled individually." });
    return res.json({ success: true, message: "Slot cancelled successfully." });
  } catch (error) {
    console.error("Manager slot cancel error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to cancel slot." });
  }
});

app.get("/api/manager/reports", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  try {
    const [summaryRows] = await db.execute(
      `SELECT
        (SELECT COUNT(*) FROM procurement_slots WHERE centre_id = ?) AS total_slots,
        (SELECT COALESCE(SUM(capacity_quintals), 0) FROM procurement_slots WHERE centre_id = ?) AS total_capacity,
        (SELECT COALESCE(SUM(booked_quintals), 0) FROM procurement_slots WHERE centre_id = ?) AS booked_quantity,
        (SELECT COUNT(*) FROM bookings b JOIN procurement_slots ps ON ps.id = b.slot_id WHERE ps.centre_id = ?) AS total_bookings,
        (SELECT COUNT(*) FROM bookings b JOIN procurement_slots ps ON ps.id = b.slot_id WHERE ps.centre_id = ? AND b.status = 'completed') AS completed_bookings`,
      [req.centreId, req.centreId, req.centreId, req.centreId, req.centreId]
    );
    const [byCrop] = await db.execute(
      `SELECT ps.crop_type, COUNT(DISTINCT ps.id) AS slots,
        COUNT(b.id) AS bookings, COALESCE(SUM(b.quantity_quintals), 0) AS quantity
       FROM procurement_slots ps LEFT JOIN bookings b ON b.slot_id = ps.id
       WHERE ps.centre_id = ? GROUP BY ps.crop_type ORDER BY ps.crop_type`,
      [req.centreId]
    );
    return res.json({ success: true, summary: summaryRows[0], byCrop });
  } catch (error) {
    console.error("Manager reports error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to load manager reports." });
  }
});

// -------------------- MANAGER STAFF DIRECTORY --------------------

app.get("/api/manager/staff", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  try {
    const [staff] = await db.execute(
      "SELECT id, full_name, phone, role, is_active, created_at FROM staff WHERE centre_id = ? ORDER BY role, full_name",
      [req.centreId]
    );
    return res.json({ success: true, staff });
  } catch (error) {
    console.error("Manager staff list error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to load staff." });
  }
});

app.post("/api/manager/staff", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  const { full_name, phone, password } = req.body;
  const name = typeof full_name === "string" ? full_name.trim() : "";
  const cleanPhone = typeof phone === "string" ? phone.trim() : "";
  if (name.length < 2 || name.length > 100 || !/^\\+?[0-9]{10,15}$/.test(cleanPhone) || typeof password !== "string" || password.length < 8 || password.length > 72) {
    return res.status(400).json({ success: false, message: "Enter a valid name, phone number and password (8–72 characters)." });
  }
  try {
    const hash = await bcrypt.hash(password, 12);
    const [result] = await db.execute(
      "INSERT INTO staff (full_name, phone, password_hash, centre_id, role, is_active) VALUES (?, ?, ?, ?, 'staff', TRUE)",
      [name, cleanPhone, hash, req.centreId]
    );
    return res.status(201).json({ success: true, staffId: result.insertId, message: "Staff account created." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ success: false, message: "This phone number is already in use." });
    console.error("Create staff error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to create staff account." });
  }
});

app.patch("/api/manager/staff/:id/status", authenticateStaffToken, async (req, res) => {
  if (req.staffRole !== "manager") return res.status(403).json({ success: false, message: "Manager access required." });
  const staffId = Number(req.params.id);
  const { is_active } = req.body;
  if (!Number.isInteger(staffId) || staffId <= 0 || typeof is_active !== "boolean") return res.status(400).json({ success: false, message: "Invalid staff status." });
  if (staffId === Number(req.staffId)) return res.status(400).json({ success: false, message: "You cannot deactivate your own account." });
  try {
    const [result] = await db.execute("UPDATE staff SET is_active = ? WHERE id = ? AND centre_id = ? AND role = 'staff'", [is_active, staffId, req.centreId]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Staff account not found." });
    return res.json({ success: true, message: "Staff status updated." });
  } catch (error) {
    console.error("Update staff status error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update staff status." });
  }
});

// -------------------- FARMER PAYMENT HISTORY --------------------



// -------------------- FARMER NOTIFICATIONS --------------------

app.get("/api/notifications/my", authenticateToken, async (req, res) => {
  try {
    const [notifications] = await db.execute(
      "SELECT id, booking_id, notification_type, title, message, is_read, created_at, read_at FROM farmer_notifications WHERE farmer_id = ? ORDER BY created_at DESC LIMIT 100",
      [req.farmerId]
    );
    const [counts] = await db.execute(
      "SELECT COUNT(*) AS unread_count FROM farmer_notifications WHERE farmer_id = ? AND is_read = FALSE",
      [req.farmerId]
    );
    return res.json({ success: true, notifications, unread_count: counts[0].unread_count });
  } catch (error) {
    console.error("Farmer notifications error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to load notifications." });
  }
});

app.patch("/api/notifications/:id/read", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ success: false, message: "Invalid notification ID." });
  try {
    const [result] = await db.execute(
      "UPDATE farmer_notifications SET is_read = TRUE, read_at = CURRENT_TIMESTAMP WHERE id = ? AND farmer_id = ?",
      [id, req.farmerId]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Notification not found." });
    return res.json({ success: true, message: "Notification marked as read." });
  } catch (error) {
    console.error("Mark notification read error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update notification." });
  }
});

app.patch("/api/notifications/read-all", authenticateToken, async (req, res) => {
  try {
    await db.execute(
      "UPDATE farmer_notifications SET is_read = TRUE, read_at = CURRENT_TIMESTAMP WHERE farmer_id = ? AND is_read = FALSE",
      [req.farmerId]
    );
    return res.json({ success: true, message: "All notifications marked as read." });
  } catch (error) {
    console.error("Mark all notifications read error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update notifications." });
  }
});

app.get("/api/payments/my", authenticateToken, async (req, res) => {
  try {
    const [payments] = await db.execute(
      `SELECT
         pt.id,
         pt.transaction_reference,
         pt.booking_id,
         pt.transaction_type,
         pt.amount,
         pt.currency,
         pt.status,
         pt.payment_method,
         pt.description,
         pt.created_at,
         b.booking_reference,
         ps.crop_type
       FROM payment_transactions pt
       LEFT JOIN bookings b
         ON pt.booking_id = b.id
       LEFT JOIN procurement_slots ps
         ON b.slot_id = ps.id
       WHERE pt.farmer_id = ?
       ORDER BY pt.created_at DESC
       LIMIT 100`,
      [req.farmerId]
    );

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.error("Farmer payment history error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch payment history.",
    });
  }
});

// -------------------- START SERVER --------------------

app.listen(PORT, () => {
  console.log(`KisanSetu API listening at http://localhost:${PORT}`);
});
