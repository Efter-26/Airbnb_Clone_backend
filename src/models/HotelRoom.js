const mongoose = require('mongoose');

const hotelRoomSchema = new mongoose.Schema({
  hotelName: {
    type: String,
    required: false,
    trim: true
  },
  title: {
    type: String,
    required: false,
    trim: true
  },
  type: {
    type: String,
    required: false
  },
  location: {
    type: String,
    required: false,
    trim: true
  },
  city: {
    type: String,
    required: false,
    trim: true
  },
  country: {
    type: String,
    required: false,
    trim: true
  },
  price: {
    type: Number,
    required: false,
    min: 0
  },
  currency: {
    type: String,
    required: false,
    default: '$'
  },
  duration: {
    type: String,
    required: false,
    default: '2 nights'
  },
  rating: {
    type: Number,
    required: false,
    min: 0,
    max: 5
  },
  reviewsCount: {
    type: Number,
    required: false,
    default: 0,
    min: 0
  },
  reviews: [{
    reviewerName: {
      type: String,
      required: true
    },
    reviewerLocation: {
      type: String,
      required: true
    },
    reviewerImage: {
      type: String
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    reviewText: {
      type: String,
      required: true
    },
    reviewDate: {
      type: Date,
      required: true
    },
    hostResponse: {
      text: String,
      date: Date
    }
  }],
  ratingBreakdown: {
    cleanliness: {
      type: Number,
      min: 0,
      max: 5
    },
    accuracy: {
      type: Number,
      min: 0,
      max: 5
    },
    checkin: {
      type: Number,
      min: 0,
      max: 5
    },
    communication: {
      type: Number,
      min: 0,
      max: 5
    },
    location: {
      type: Number,
      min: 0,
      max: 5
    },
    value: {
      type: Number,
      min: 0,
      max: 5
    }
  },
  imageUrl: {
    type: String,
    required: false
  },
  images: [{
    type: String
  }],
  isGuestFavorite: {
    type: Boolean,
    default: false
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    required: false
  },
  amenities: [{
    type: String
  }],
  maxGuests: {
    type: Number,
    required: false,
    min: 1
  },
  guestCapacity: {
    adults: {
      type: Number,
      required: false,
      min: 1,
      default: 1
    },
    children: {
      type: Number,
      required: false,
      min: 0,
      default: 0
    },
    infants: {
      type: Number,
      required: false,
      min: 0,
      default: 0
    },
    pets: {
      type: Number,
      required: false,
      min: 0,
      default: 0
    }
  },
  bedrooms: {
    type: Number,
    required: false,
    min: 0
  },
  bathrooms: {
    type: Number,
    required: false,
    min: 0
  },
  description: {
    type: String,
    trim: true
  },
  highlights: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    icon: {
      type: String
    }
  }],
  houseRules: [{
    type: String
  }],
  safetyInfo: [{
    type: String
  }],
  cancellationPolicy: {
    type: String,
    enum: ['Flexible', 'Moderate', 'Strict', 'Super strict'],
    default: 'Moderate'
  },
  checkInTime: {
    type: String,
    default: '3:00 PM'
  },
  checkOutTime: {
    type: String,
    default: '11:00 AM'
  },
  selfCheckIn: {
    type: Boolean,
    default: false
  },
  instantBook: {
    type: Boolean,
    default: false
  },
  rareFind: {
    type: Boolean,
    default: false
  },
  bookingStatus: {
    type: String,
    enum: ['Available', 'Rare find', 'Usually booked', 'Fully booked'],
    default: 'Available'
  },
  priceDetails: {
    basePrice: {
      type: Number,
      required: false
    },
    originalPrice: {
      type: Number
    },
    discount: {
      type: Number,
      default: 0
    },
    cleaningFee: {
      type: Number,
      default: 0
    },
    serviceFee: {
      type: Number,
      default: 0
    },
    taxes: {
      type: Number,
      default: 0
    }
  },
  host: {
    name: {
      type: String,
      required: false
    },
    avatar: String,
    isSuperhost: {
      type: Boolean,
      default: false
    },
    profileImageUrl: {
      type: String
    },
    reviewsCount: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      min: 0,
      max: 5
    },
    yearsHosting: {
      type: Number,
      default: 0
    },
    livesIn: {
      type: String
    },
    coHosts: [{
      name: {
        type: String
      },
      profileImageUrl: {
        type: String
      }
    }],
    responseRate: {
      type: String
    },
    responseTime: {
      type: String
    },
    joinedDate: {
      type: Date
    },
    verified: {
      type: Boolean,
      default: false
    }
  },
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  availability: {
    startDate: {
      type: Date,
      required: false
    },
    endDate: {
      type: Date,
      required: false
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    blockedDates: [{
      startDate: Date,
      endDate: Date,
      reason: String
    }]
  },
  languages: {
    english: {
      title: String,
      description: String
    },
    bangla: {
      title: String,
      description: String
    }
  }
}, {
  timestamps: true
});

// Index for better query performance
hotelRoomSchema.index({ city: 1, category: 1 });
hotelRoomSchema.index({ price: 1 });
hotelRoomSchema.index({ rating: -1 });

module.exports = mongoose.model('HotelRoom', hotelRoomSchema);
