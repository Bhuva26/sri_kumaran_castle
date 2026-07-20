const Booking = require('../../src/models/Booking');

const hoursFromNow = (h) => new Date(Date.now() + h * 60 * 60 * 1000);

describe('Booking model', () => {
  describe('canBeCancelled', () => {
    it('allows cancellation when check-in is more than 24 hours away', () => {
      const booking = new Booking({ checkIn: hoursFromNow(48), status: 'confirmed' });
      expect(booking.canBeCancelled()).toEqual({ canCancel: true });
    });

    it('blocks cancellation within 24 hours of check-in', () => {
      const booking = new Booking({ checkIn: hoursFromNow(5), status: 'confirmed' });
      const result = booking.canBeCancelled();
      expect(result.canCancel).toBe(false);
      expect(result.reason).toMatch(/24 hours/);
    });

    it.each(['checked-in', 'checked-out', 'cancelled'])(
      'blocks cancellation when status is "%s"',
      (status) => {
        const booking = new Booking({ checkIn: hoursFromNow(72), status });
        const result = booking.canBeCancelled();
        expect(result.canCancel).toBe(false);
        expect(result.reason).toContain(status);
      }
    );
  });

  describe('calculateRefund', () => {
    const makeBooking = (hours) =>
      new Booking({ checkIn: hoursFromNow(hours), pricing: { totalAmount: 1000 } });

    it('refunds 100% when more than 7 days remain', () => {
      const result = makeBooking(24 * 8).calculateRefund();
      expect(result.refundPercentage).toBe(100);
      expect(result.refundAmount).toBe(1000);
      expect(result.deductionAmount).toBe(0);
    });

    it('refunds 75% between 3 and 7 days out', () => {
      const result = makeBooking(24 * 4).calculateRefund();
      expect(result.refundPercentage).toBe(75);
      expect(result.refundAmount).toBe(750);
      expect(result.deductionAmount).toBe(250);
    });

    it('refunds 50% between 1 and 3 days out', () => {
      const result = makeBooking(48).calculateRefund();
      expect(result.refundPercentage).toBe(50);
      expect(result.refundAmount).toBe(500);
    });

    it('refunds nothing within 24 hours of check-in', () => {
      const result = makeBooking(5).calculateRefund();
      expect(result.refundPercentage).toBe(0);
      expect(result.refundAmount).toBe(0);
      expect(result.deductionAmount).toBe(1000);
    });
  });

  describe('updateStatus', () => {
    it('updates the status, records who changed it and appends to the timeline', async () => {
      const booking = new Booking({ status: 'pending' });
      booking.save = jest.fn().mockResolvedValue(booking);
      const userId = '507f1f77bcf86cd799439011';

      await booking.updateStatus('confirmed', userId, 'payment received');

      expect(booking.status).toBe('confirmed');
      expect(String(booking.lastUpdatedBy)).toBe(userId);
      expect(booking.timeline).toHaveLength(1);
      expect(booking.timeline[0].status).toBe('confirmed');
      expect(booking.timeline[0].note).toBe('payment received');
      expect(booking.save).toHaveBeenCalledTimes(1);
    });
  });

  describe('generated bookingId', () => {
    it('starts with the BK prefix', () => {
      const booking = new Booking({});
      expect(booking.bookingId).toMatch(/^BK/);
    });
  });
});
