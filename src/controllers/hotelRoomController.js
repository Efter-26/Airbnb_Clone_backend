const HotelRoom = require('../models/HotelRoom');

// @desc    Get all hotel rooms
// @route   GET /api/hotelrooms
// @access  Public
const getHotelRooms = async (req, res) => {
  try {
    const hotelRooms = await HotelRoom.find({}).lean();

    res.json({
      success: true,
      data: hotelRooms
    });

  } catch (error) {
    console.error('Error fetching hotel rooms:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotel rooms',
      error: error.message
    });
  }
};


// @desc    Get single hotel room by ID
// @route   GET /api/hotelrooms/:id
// @access  Public
const getHotelRoomById = async (req, res) => {
  try {
    const room = await HotelRoom.findById(req.params.id);
    
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Hotel room not found'
      });
    }

    res.json({
      success: true,
      data: room
    });

  } catch (error) {
    console.error('Error fetching hotel room:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotel room',
      error: error.message
    });
  }
};

// @desc    Search hotel rooms with filters
// @route   GET /api/hotelrooms/search
// @access  Public
const searchHotelRooms = async (req, res) => {
  try {
    const {
      where, // destination (city, country)
      checkIn, // check-in date
      checkOut, // check-out date
      guests, // total number of guests
      adults = 1,
      children = 0,
      infants = 0,
      pets = 0
    } = req.query;

    // Build filter object
    const filter = {};

    // Destination filter (where)
    if (where) {
      filter.$or = [
        { city: new RegExp(where, 'i') },
        { country: new RegExp(where, 'i') },
        { location: new RegExp(where, 'i') }
      ];
    }

    // Guest capacity filter
    const totalGuests = parseInt(adults) + parseInt(children) + parseInt(infants);
    if (guests) {
      filter.maxGuests = { $gte: parseInt(guests) };
    } else {
      filter.maxGuests = { $gte: totalGuests };
    }

    // Guest capacity details
    filter['guestCapacity.adults'] = { $gte: parseInt(adults) };
    filter['guestCapacity.children'] = { $gte: parseInt(children) };
    filter['guestCapacity.infants'] = { $gte: parseInt(infants) };
    filter['guestCapacity.pets'] = { $gte: parseInt(pets) };

    // Date availability filter (when)
    if (checkIn && checkOut) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      // Check if room is available for the requested dates
      filter['availability.startDate'] = { $lte: checkInDate };
      filter['availability.endDate'] = { $gte: checkOutDate };
      filter['availability.isAvailable'] = true;

      // Check for blocked dates
      filter['availability.blockedDates'] = {
        $not: {
          $elemMatch: {
            startDate: { $lte: checkOutDate },
            endDate: { $gte: checkInDate }
          }
        }
      };
    }

    // Execute search query
    const hotelRooms = await HotelRoom.find(filter).lean();

    res.json({
      success: true,
      data: hotelRooms,
      searchCriteria: {
        where,
        checkIn,
        checkOut,
        guests: {
          adults: parseInt(adults),
          children: parseInt(children),
          infants: parseInt(infants),
          pets: parseInt(pets),
          total: totalGuests
        }
      }
    });

  } catch (error) {
    console.error('Error searching hotel rooms:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching hotel rooms',
      error: error.message
    });
  }
};

// @desc    Create new hotel room
// @route   POST /api/hotelrooms
// @access  Public
const createHotelRoom = async (req, res) => {
  try {
    const hotelRoom = await HotelRoom.create(req.body);
    
    res.status(201).json({
      success: true,
      data: hotelRoom
    });

  } catch (error) {
    console.error('Error creating hotel room:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating hotel room',
      error: error.message
    });
  }
};

module.exports = {
  getHotelRooms,
  getHotelRoomById,
  searchHotelRooms,
  createHotelRoom
};
