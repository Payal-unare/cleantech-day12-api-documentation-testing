const express = require("express");
const pool = require("../db");
const { authenticateToken, authorizeRole } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get a paginated list of users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated user list
 *       400:
 *         description: Invalid pagination values
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin role required
 */
router.get("/", authenticateToken, authorizeRole("admin"), async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);

  if (
    !Number.isInteger(page) || page < 1 ||
    !Number.isInteger(limit) || limit < 1 || limit > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "Page must be at least 1 and limit must be between 1 and 100."
    });
  }

  try {
    const offset = (page - 1) * limit;

    const result = await pool.query(
      `SELECT user_id, name, email, role
       FROM users
       ORDER BY user_id
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    const countResult = await pool.query("SELECT COUNT(*) FROM users");

    res.json({
      success: true,
      data: result.rows,
      pagination: {
        page,
        limit,
        total: Number(countResult.rows[0].count),
        totalPages: Math.ceil(Number(countResult.rows[0].count) / limit)
      }
    });
  } catch (error) {
    console.error("List users error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve users."
    });
  }
});

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       200:
 *         description: User found
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 */
router.get("/:id", authenticateToken, authorizeRole("admin"), async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "User ID must be a positive integer."
    });
  }

  try {
    const result = await pool.query(
      "SELECT user_id, name, email, role FROM users WHERE user_id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Get user error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve user."
    });
  }
});

module.exports = router;
