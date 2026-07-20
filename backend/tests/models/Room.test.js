const Room = require('../../src/models/Room');

const validRoomData = () => ({
  name: 'Deluxe Suite',
  type: 'deluxe',
  description: 'A comfortable room.',
  price: { base: 1000, weekend: 1200, holiday: 1500 },
  capacity: { adults: 2 },
  size: 200,
  bedType: 'queen',
  location: { floor: 1, roomNumber: '101' },
  createdBy: '507f1f77bcf86cd799439011',
});

describe('Room model', () => {
  describe('validation', () => {
    it('accepts a valid room', () => {
      const room = new Room(validRoomData());
      expect(room.validateSync()).toBeUndefined();
    });

    it('rejects an unknown room type', () => {
      const room = new Room({ ...validRoomData(), type: 'penthouse' });
      expect(room.validateSync().errors.type).toBeDefined();
    });

    it('rejects a negative base price', () => {
      const room = new Room({
        ...validRoomData(),
        price: { base: -5 },
      });
      expect(room.validateSync().errors['price.base']).toBeDefined();
    });

    it('rejects a room size below the minimum', () => {
      const room = new Room({ ...validRoomData(), size: 50 });
      expect(room.validateSync().errors.size).toBeDefined();
    });
  });

  describe('isAvailableForDates', () => {
    it('returns true when there are no blocked dates', () => {
      const room = new Room(validRoomData());
      const available = room.isAvailableForDates('2026-08-01', '2026-08-05');
      expect(available).toBe(true);
    });

    it('returns false when the requested range overlaps a blocked range', () => {
      const room = new Room({
        ...validRoomData(),
        availability: {
          blockedDates: [{ from: '2026-08-03', to: '2026-08-06', reason: 'maintenance' }],
        },
      });
      expect(room.isAvailableForDates('2026-08-04', '2026-08-05')).toBe(false);
    });

    it('returns true when the requested range is entirely before a blocked range', () => {
      const room = new Room({
        ...validRoomData(),
        availability: {
          blockedDates: [{ from: '2026-08-10', to: '2026-08-15' }],
        },
      });
      expect(room.isAvailableForDates('2026-08-01', '2026-08-05')).toBe(true);
    });
  });

  describe('calculatePrice', () => {
    it('charges the base price for weekday-only stays', () => {
      const room = new Room(validRoomData());
      // Mon 2026-07-20 -> Wed 2026-07-22 : 2 weekday nights.
      const result = room.calculatePrice(new Date(2026, 6, 20), new Date(2026, 6, 22));

      expect(result.nights).toBe(2);
      expect(result.totalPrice).toBe(2000);
      expect(result.pricePerNight).toBe(1000);
    });

    it('charges the weekend price for Saturday and Sunday nights', () => {
      const room = new Room(validRoomData());
      // Sat 2026-07-18 -> Mon 2026-07-20 : Sat + Sun nights.
      const result = room.calculatePrice(new Date(2026, 6, 18), new Date(2026, 6, 20));

      expect(result.nights).toBe(2);
      expect(result.totalPrice).toBe(2400);
    });

    it('returns a breakdown consistent with the number of nights', () => {
      const room = new Room(validRoomData());
      const result = room.calculatePrice(new Date(2026, 6, 20), new Date(2026, 6, 23));

      expect(result.nights).toBe(3);
      expect(result.breakdown.base).toBe(3000);
      expect(result.weekendPrice).toBe(1200);
    });
  });

  describe('findAvailableRooms', () => {
    it('builds a query for available active rooms and filters by date', async () => {
      const roomA = { isAvailableForDates: jest.fn().mockReturnValue(true) };
      const roomB = { isAvailableForDates: jest.fn().mockReturnValue(false) };
      const find = jest
        .spyOn(Room, 'find')
        .mockReturnValue(Promise.resolve([roomA, roomB]));

      const result = await Room.findAvailableRooms('2026-08-01', '2026-08-05', 2, 'deluxe');

      expect(find).toHaveBeenCalledWith({
        'availability.isAvailable': true,
        isActive: true,
        'capacity.adults': { $gte: 2 },
        type: 'deluxe',
      });
      expect(result).toEqual([roomA]);
    });

    it('omits the type filter when no room type is provided', async () => {
      jest.spyOn(Room, 'find').mockReturnValue(Promise.resolve([]));

      await Room.findAvailableRooms('2026-08-01', '2026-08-05', 1);

      expect(Room.find).toHaveBeenCalledWith({
        'availability.isAvailable': true,
        isActive: true,
        'capacity.adults': { $gte: 1 },
      });
    });
  });
});
