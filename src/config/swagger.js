const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Airbnb Clone API',
      version: '1.0.0',
      description: 'A RESTful API for Airbnb clone application with hotel room management',
      contact: {
        name: 'API Support',
        email: 'support@airbnbclone.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Development server'
      },
      {
        url: 'https://airbnb-clone-backend-mauve.vercel.app',
        description: 'Production server'
      }
    ],
    components: {
      schemas: {
        HotelRoom: {
          type: 'object',
          required: ['title', 'type', 'location', 'city', 'country', 'price', 'rating', 'imageUrl', 'category', 'maxGuests', 'bedrooms', 'bathrooms', 'host'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the hotel room'
            },
            title: {
              type: 'string',
              description: 'Title of the hotel room',
              example: 'Room in Bukit Bintang'
            },
            type: {
              type: 'string',
              enum: ['Room', 'Apartment', 'Condo', 'House', 'Villa'],
              description: 'Type of accommodation'
            },
            location: {
              type: 'string',
              description: 'Location within the city',
              example: 'Bukit Bintang'
            },
            city: {
              type: 'string',
              description: 'City name',
              example: 'Kuala Lumpur'
            },
            country: {
              type: 'string',
              description: 'Country name',
              example: 'Malaysia'
            },
            price: {
              type: 'number',
              description: 'Price per duration',
              example: 45
            },
            currency: {
              type: 'string',
              description: 'Currency symbol',
              example: '$',
              default: '$'
            },
            duration: {
              type: 'string',
              description: 'Duration for the price',
              example: '2 nights',
              default: '2 nights'
            },
            rating: {
              type: 'number',
              minimum: 0,
              maximum: 5,
              description: 'Average rating',
              example: 4.93
            },
            reviewsCount: {
              type: 'integer',
              minimum: 0,
              description: 'Total number of reviews',
              example: 144
            },
            reviews: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  reviewerName: {
                    type: 'string',
                    description: 'Name of the reviewer'
                  },
                  reviewerLocation: {
                    type: 'string',
                    description: 'Location of the reviewer'
                  },
                  reviewerImage: {
                    type: 'string',
                    format: 'uri',
                    description: 'Profile image of the reviewer'
                  },
                  rating: {
                    type: 'integer',
                    minimum: 1,
                    maximum: 5,
                    description: 'Rating given by the reviewer'
                  },
                  reviewText: {
                    type: 'string',
                    description: 'Review text'
                  },
                  reviewDate: {
                    type: 'string',
                    format: 'date',
                    description: 'Date of the review'
                  },
                  hostResponse: {
                    type: 'object',
                    properties: {
                      text: {
                        type: 'string',
                        description: 'Host response text'
                      },
                      date: {
                        type: 'string',
                        format: 'date',
                        description: 'Date of host response'
                      }
                    }
                  }
                }
              }
            },
            ratingBreakdown: {
              type: 'object',
              properties: {
                cleanliness: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Cleanliness rating'
                },
                accuracy: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Accuracy rating'
                },
                checkin: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Check-in rating'
                },
                communication: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Communication rating'
                },
                location: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Location rating'
                },
                value: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Value rating'
                }
              }
            },
            imageUrl: {
              type: 'string',
              format: 'uri',
              description: 'Main image URL'
            },
            images: {
              type: 'array',
              items: {
                type: 'string',
                format: 'uri'
              },
              description: 'Additional image URLs'
            },
            isGuestFavorite: {
              type: 'boolean',
              description: 'Whether it is a guest favorite',
              default: false
            },
            isFavorite: {
              type: 'boolean',
              description: 'Whether current user has favorited it',
              default: false
            },
            category: {
              type: 'string',
              enum: ['Popular homes', 'Available next month', 'Trending', 'New listings'],
              description: 'Category for grouping'
            },
            amenities: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'List of amenities',
              example: ['WiFi', 'Kitchen', 'Air conditioning']
            },
            maxGuests: {
              type: 'integer',
              minimum: 1,
              description: 'Maximum number of guests'
            },
            guestCapacity: {
              type: 'object',
              required: ['adults'],
              properties: {
                adults: {
                  type: 'integer',
                  minimum: 1,
                  description: 'Number of adults the room can accommodate'
                },
                children: {
                  type: 'integer',
                  minimum: 0,
                  description: 'Number of children the room can accommodate'
                },
                infants: {
                  type: 'integer',
                  minimum: 0,
                  description: 'Number of infants the room can accommodate'
                },
                pets: {
                  type: 'integer',
                  minimum: 0,
                  description: 'Number of pets the room can accommodate'
                }
              }
            },
            bedrooms: {
              type: 'integer',
              minimum: 0,
              description: 'Number of bedrooms'
            },
            bathrooms: {
              type: 'integer',
              minimum: 0,
              description: 'Number of bathrooms'
            },
            description: {
              type: 'string',
              description: 'Room description'
            },
            highlights: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: {
                    type: 'string',
                    description: 'Highlight title'
                  },
                  description: {
                    type: 'string',
                    description: 'Highlight description'
                  },
                  icon: {
                    type: 'string',
                    description: 'Highlight icon'
                  }
                }
              }
            },
            houseRules: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'List of house rules'
            },
            safetyInfo: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'Safety information'
            },
            cancellationPolicy: {
              type: 'string',
              enum: ['Flexible', 'Moderate', 'Strict', 'Super strict'],
              description: 'Cancellation policy'
            },
            checkInTime: {
              type: 'string',
              description: 'Check-in time',
              example: '3:00 PM'
            },
            checkOutTime: {
              type: 'string',
              description: 'Check-out time',
              example: '11:00 AM'
            },
            selfCheckIn: {
              type: 'boolean',
              description: 'Whether self check-in is available'
            },
            instantBook: {
              type: 'boolean',
              description: 'Whether instant booking is available'
            },
            rareFind: {
              type: 'boolean',
              description: 'Whether this is a rare find'
            },
            bookingStatus: {
              type: 'string',
              enum: ['Available', 'Rare find', 'Usually booked', 'Fully booked'],
              description: 'Current booking status'
            },
            priceDetails: {
              type: 'object',
              properties: {
                basePrice: {
                  type: 'number',
                  description: 'Base price per night'
                },
                originalPrice: {
                  type: 'number',
                  description: 'Original price before discount'
                },
                discount: {
                  type: 'number',
                  description: 'Discount amount'
                },
                cleaningFee: {
                  type: 'number',
                  description: 'Cleaning fee'
                },
                serviceFee: {
                  type: 'number',
                  description: 'Service fee'
                },
                taxes: {
                  type: 'number',
                  description: 'Taxes'
                }
              }
            },
            host: {
              type: 'object',
              required: ['name'],
              properties: {
                name: {
                  type: 'string',
                  description: 'Host name'
                },
                avatar: {
                  type: 'string',
                  format: 'uri',
                  description: 'Host avatar URL'
                },
                isSuperhost: {
                  type: 'boolean',
                  description: 'Whether host is a superhost',
                  default: false
                },
                profileImageUrl: {
                  type: 'string',
                  format: 'uri',
                  description: 'Host profile image URL'
                },
                reviewsCount: {
                  type: 'integer',
                  description: 'Number of host reviews'
                },
                rating: {
                  type: 'number',
                  minimum: 0,
                  maximum: 5,
                  description: 'Host rating'
                },
                yearsHosting: {
                  type: 'integer',
                  description: 'Years of hosting experience'
                },
                livesIn: {
                  type: 'string',
                  description: 'Where the host lives'
                },
                coHosts: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Co-host name'
                      },
                      profileImageUrl: {
                        type: 'string',
                        format: 'uri',
                        description: 'Co-host profile image URL'
                      }
                    }
                  }
                },
                responseRate: {
                  type: 'string',
                  description: 'Host response rate',
                  example: '100%'
                },
                responseTime: {
                  type: 'string',
                  description: 'Host response time',
                  example: 'within an hour'
                },
                joinedDate: {
                  type: 'string',
                  format: 'date',
                  description: 'Date host joined'
                },
                verified: {
                  type: 'boolean',
                  description: 'Whether host is verified'
                }
              }
            },
            coordinates: {
              type: 'object',
              properties: {
                latitude: {
                  type: 'number',
                  description: 'Latitude coordinate'
                },
                longitude: {
                  type: 'number',
                  description: 'Longitude coordinate'
                }
              }
            },
            availability: {
              type: 'object',
              properties: {
                startDate: {
                  type: 'string',
                  format: 'date',
                  description: 'Available from date'
                },
                endDate: {
                  type: 'string',
                  format: 'date',
                  description: 'Available until date'
                },
                isAvailable: {
                  type: 'boolean',
                  description: 'Current availability status',
                  default: true
                }
              }
            },
            languages: {
              type: 'object',
              properties: {
                english: {
                  type: 'object',
                  properties: {
                    title: {
                      type: 'string',
                      description: 'English title'
                    },
                    description: {
                      type: 'string',
                      description: 'English description'
                    }
                  }
                },
                bangla: {
                  type: 'object',
                  properties: {
                    title: {
                      type: 'string',
                      description: 'Bangla title'
                    },
                    description: {
                      type: 'string',
                      description: 'Bangla description'
                    }
                  }
                }
              }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              description: 'Error message'
            },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: {
                    type: 'string'
                  },
                  param: {
                    type: 'string'
                  },
                  location: {
                    type: 'string'
                  }
                }
              }
            }
          }
        },
        Success: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              description: 'Response data'
            },
            message: {
              type: 'string',
              description: 'Success message'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
