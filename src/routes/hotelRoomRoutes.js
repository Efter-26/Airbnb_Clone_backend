const express = require('express');
const {
  getHotelRooms,
  getHotelRoomById,
  searchHotelRooms,
  createHotelRoom
} = require('../controllers/hotelRoomController');

const router = express.Router();

/**
 * @swagger
 * /api/hotelrooms:
 *   get:
 *     summary: Get all hotel rooms
 *     tags: [Hotel Rooms]
 *     responses:
 *       200:
 *         description: Successfully retrieved all hotel rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/HotelRoom'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   post:
 *     summary: Create a new hotel room
 *     tags: [Hotel Rooms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/HotelRoom'
 *           example:
 *             title: "Luxury Apartment in Downtown"
 *             type: "Apartment"
 *             city: "New York"
 *             country: "USA"
 *             price: 150
 *             currency: "$"
 *             rating: 4.8
 *             imageUrl: "https://example.com/image.jpg"
 *             category: "Popular homes"
 *             maxGuests: 4
 *             bedrooms: 2
 *             bathrooms: 2
 *             description: "Beautiful apartment with city views"
 *             host:
 *               name: "John Doe"
 *               isSuperhost: true
 *             amenities: ["WiFi", "Kitchen", "Air conditioning"]
 *     responses:
 *       201:
 *         description: Hotel room created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/HotelRoom'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/hotelrooms/{id}:
 *   get:
 *     summary: Get single hotel room by ID
 *     tags: [Hotel Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Hotel room ID
 *     responses:
 *       200:
 *         description: Successfully retrieved hotel room details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/HotelRoom'
 *       404:
 *         description: Hotel room not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Hotel room not found"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/hotelrooms/search:
 *   get:
 *     summary: Search hotel rooms with filters
 *     tags: [Hotel Rooms]
 *     parameters:
 *       - in: query
 *         name: where
 *         schema:
 *           type: string
 *         description: Destination (city, country, location)
 *         example: "Kuala Lumpur"
 *       - in: query
 *         name: checkIn
 *         schema:
 *           type: string
 *           format: date
 *         description: Check-in date (YYYY-MM-DD)
 *         example: "2024-01-15"
 *       - in: query
 *         name: checkOut
 *         schema:
 *           type: string
 *           format: date
 *         description: Check-out date (YYYY-MM-DD)
 *         example: "2024-01-20"
 *       - in: query
 *         name: guests
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Total number of guests
 *         example: 2
 *       - in: query
 *         name: adults
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Number of adults
 *       - in: query
 *         name: children
 *         schema:
 *           type: integer
 *           minimum: 0
 *           default: 0
 *         description: Number of children
 *       - in: query
 *         name: infants
 *         schema:
 *           type: integer
 *           minimum: 0
 *           default: 0
 *         description: Number of infants
 *       - in: query
 *         name: pets
 *         schema:
 *           type: integer
 *           minimum: 0
 *           default: 0
 *         description: Number of pets
 *     responses:
 *       200:
 *         description: Successfully retrieved filtered hotel rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/HotelRoom'
 *                 searchCriteria:
 *                   type: object
 *                   properties:
 *                     where:
 *                       type: string
 *                     checkIn:
 *                       type: string
 *                       format: date
 *                     checkOut:
 *                       type: string
 *                       format: date
 *                     guests:
 *                       type: object
 *                       properties:
 *                         adults:
 *                           type: integer
 *                         children:
 *                           type: integer
 *                         infants:
 *                           type: integer
 *                         pets:
 *                           type: integer
 *                         total:
 *                           type: integer
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

// Routes
router.get('/', getHotelRooms);
router.get('/search', searchHotelRooms);
router.get('/:id', getHotelRoomById);
router.post('/', createHotelRoom);

module.exports = router;
