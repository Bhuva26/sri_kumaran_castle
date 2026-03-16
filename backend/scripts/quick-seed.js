const mongoose = require('mongoose');
const Room = require('../src/models/Room');
require('dotenv').config();

// Simple rooms data without createdBy requirement
const simpleRooms = [
  {
    name: "Standard Room",
    type: "standard",
    description: "Comfortable and well-appointed rooms with all essential amenities for a pleasant stay. Ideal for solo travelers and couples.",
    images: [{
      url: "https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Standard Room"
    }],
    amenities: ["wifi", "ac", "tv", "minibar", "safe"],
    capacity: {
      adults: 2,
      children: 0
    },
    price: {
      base: 1500,
      weekend: 1800,
      holiday: 2000
    },
    availability: {
      isAvailable: true,
      blockedDates: []
    },
    ratings: {
      average: 4.2,
      count: 15
    },
    isActive: true,
    location: {
      roomNumber: "101",
      floor: 1,
      bedType: "double",
      size: "250"
    },
    createdBy: null // Temporarily set to null to bypass validation
  },
  {
    name: "Deluxe Room",
    type: "deluxe",
    description: "Elegantly designed rooms with premium furnishings and stunning views. Perfect for those seeking extra comfort and luxury.",
    images: [{
      url: "https://images.unsplash.com/photo-1611892446495-6e5fec2b7d7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Deluxe Room"
    }],
    amenities: ["ac", "wifi", "tv", "minibar", "safe", "balcony"],
    capacity: {
      adults: 2,
      children: 0
    },
    price: {
      base: 2500,
      weekend: 3000,
      holiday: 3500
    },
    availability: {
      isAvailable: true,
      blockedDates: []
    },
    ratings: {
      average: 4.5,
      count: 23
    },
    isActive: true,
    location: {
      roomNumber: "102",
      floor: 1,
      bedType: "queen",
      size: "350"
    },
    createdBy: null
  },
  {
    name: "Premier Room",
    type: "premier",
    description: "Spacious premier rooms with a separate sitting area and top-of-the-line amenities. The ultimate comfort experience.",
    images: [{
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Premier Room"
    }],
    amenities: ["ac", "wifi", "tv", "minibar", "safe", "balcony", "work-desk"],
    capacity: {
      adults: 4,
      children: 2
    },
    price: {
      base: 3500,
      weekend: 4200,
      holiday: 4900
    },
    availability: {
      isAvailable: true,
      blockedDates: []
    },
    ratings: {
      average: 4.7,
      count: 18
    },
    isActive: true,
    location: {
      roomNumber: "103",
      floor: 2,
      bedType: "king",
      size: "450"
    },
    createdBy: null
  },
  {
    name: "Family Suite",
    type: "family",
    description: "Generous family suites with separate living and sleeping areas. Designed for families who want space and luxury.",
    images: [{
      url: "https://images.unsplash.com/photo-1564013799919-ab600027ffcac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Family Suite"
    }],
    amenities: ["ac", "wifi", "tv", "minibar", "safe", "balcony", "work-desk", "kitchenette"],
    capacity: {
      adults: 4,
      children: 2
    },
    price: {
      base: 5000,
      weekend: 6000,
      holiday: 7000
    },
    availability: {
      isAvailable: true,
      blockedDates: []
    },
    ratings: {
      average: 4.8,
      count: 12
    },
    isActive: true,
    location: {
      roomNumber: "104",
      floor: 3,
      bedType: "sofa-cum-bed",
      size: "600"
    },
    createdBy: null
  }
];

async function quickSeed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Temporarily remove the createdBy requirement
    const roomSchema = Room.schema;
    const createdByField = roomSchema.paths.createdBy;
    roomSchema.paths.createdBy.required = false;

    // Clear existing rooms
    await Room.deleteMany({});
    console.log('🗑️ Cleared existing rooms');

    // Insert sample rooms
    const insertedRooms = await Room.insertMany(simpleRooms);
    console.log(`✅ Successfully inserted ${insertedRooms.length} rooms`);

    // Log inserted rooms
    insertedRooms.forEach((room, index) => {
      console.log(`🏨 Room ${index + 1}: ${room.name} (${room.type}) - ₹${room.price.base}/night`);
    });

    console.log('🎉 Quick seeding completed! Rooms are now available on the website.');
    
  } catch (error) {
    console.error('❌ Error seeding rooms:', error);
  } finally {
    await mongoose.connection.close();
  }
}

// Run the seeding function
quickSeed();
