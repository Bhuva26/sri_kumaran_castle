const jwt = require('jsonwebtoken');

jest.mock('../../src/models/User');
jest.mock('../../src/models/Booking');
jest.mock('../../src/models/Review');

const User = require('../../src/models/User');
const Booking = require('../../src/models/Booking');
const Review = require('../../src/models/Review');
const {
  protect,
  authorize,
  authorizeOwner,
  requireVerification,
  authorizeBookingAccess,
  authorizeReviewAccess,
  optionalAuth,
} = require('../../src/middleware/auth');

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('auth middleware', () => {
  beforeEach(() => {
    process.env.JWT_SECRET = 'test-secret';
    jest.restoreAllMocks();
  });

  describe('protect', () => {
    it('rejects requests without a token', async () => {
      const req = { headers: {} };
      const res = mockRes();
      const next = jest.fn();

      await protect(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(next).not.toHaveBeenCalled();
    });

    it('rejects an invalid token', async () => {
      jest.spyOn(jwt, 'verify').mockImplementation(() => {
        throw new Error('bad token');
      });
      const req = { headers: { authorization: 'Bearer bad' } };
      const res = mockRes();
      const next = jest.fn();

      await protect(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'Token is not valid.' })
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('rejects when the user referenced by the token no longer exists', async () => {
      jest.spyOn(jwt, 'verify').mockReturnValue({ id: 'u1' });
      User.findById.mockResolvedValue(null);
      const req = { headers: { authorization: 'Bearer good' } };
      const res = mockRes();
      const next = jest.fn();

      await protect(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(next).not.toHaveBeenCalled();
    });

    it('attaches the user and calls next for a valid token', async () => {
      const user = { _id: 'u1', role: 'user' };
      jest.spyOn(jwt, 'verify').mockReturnValue({ id: 'u1' });
      User.findById.mockResolvedValue(user);
      const req = { headers: { authorization: 'Bearer good' } };
      const res = mockRes();
      const next = jest.fn();

      await protect(req, res, next);

      expect(req.user).toBe(user);
      expect(next).toHaveBeenCalledTimes(1);
      expect(res.status).not.toHaveBeenCalled();
    });
  });

  describe('authorize', () => {
    it('rejects an unauthenticated request', () => {
      const res = mockRes();
      const next = jest.fn();
      authorize('admin')({}, res, next);
      expect(res.status).toHaveBeenCalledWith(401);
      expect(next).not.toHaveBeenCalled();
    });

    it('rejects a role that is not permitted', () => {
      const res = mockRes();
      const next = jest.fn();
      authorize('admin')({ user: { role: 'user' } }, res, next);
      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });

    it('allows a permitted role', () => {
      const res = mockRes();
      const next = jest.fn();
      authorize('admin', 'staff')({ user: { role: 'staff' } }, res, next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(res.status).not.toHaveBeenCalled();
    });
  });

  describe('authorizeOwner', () => {
    it('rejects an unauthenticated request', () => {
      const res = mockRes();
      const next = jest.fn();
      authorizeOwner()({ params: {}, body: {} }, res, next);
      expect(res.status).toHaveBeenCalledWith(401);
    });

    it('always allows admins', () => {
      const res = mockRes();
      const next = jest.fn();
      const req = { user: { role: 'admin', _id: 'a1' }, params: { id: 'other' }, body: {} };
      authorizeOwner()(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('allows staff on booking routes', () => {
      const res = mockRes();
      const next = jest.fn();
      const req = {
        user: { role: 'staff', _id: 's1' },
        params: {},
        body: {},
        route: { path: '/bookings/:id' },
      };
      authorizeOwner()(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('rejects a user accessing a resource they do not own', () => {
      const res = mockRes();
      const next = jest.fn();
      const req = {
        user: { role: 'user', _id: 'u1' },
        params: { id: 'u2' },
        body: {},
        route: { path: '/users/:id' },
      };
      authorizeOwner()(req, res, next);
      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });

    it('allows a user accessing their own resource', () => {
      const res = mockRes();
      const next = jest.fn();
      const req = {
        user: { role: 'user', _id: 'u1' },
        params: { id: 'u1' },
        body: {},
        route: { path: '/users/:id' },
      };
      authorizeOwner()(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
    });
  });

  describe('requireVerification', () => {
    it('rejects an unverified user', () => {
      const res = mockRes();
      const next = jest.fn();
      requireVerification({ user: { isVerified: false } }, res, next);
      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });

    it('allows a verified user', () => {
      const res = mockRes();
      const next = jest.fn();
      requireVerification({ user: { isVerified: true } }, res, next);
      expect(next).toHaveBeenCalledTimes(1);
    });
  });

  describe('authorizeBookingAccess', () => {
    const withBooking = (booking) =>
      Booking.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(booking) });

    it('returns 404 when the booking does not exist', async () => {
      withBooking(null);
      const res = mockRes();
      const next = jest.fn();
      await authorizeBookingAccess({ params: { id: 'b1' }, user: { role: 'user' } }, res, next);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(next).not.toHaveBeenCalled();
    });

    it('lets an admin access any booking', async () => {
      const booking = { user: { _id: 'someone' } };
      withBooking(booking);
      const req = { params: { id: 'b1' }, user: { role: 'admin', _id: 'a1' } };
      const res = mockRes();
      const next = jest.fn();
      await authorizeBookingAccess(req, res, next);
      expect(req.booking).toBe(booking);
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('blocks a user from accessing a booking they do not own', async () => {
      withBooking({ user: { _id: 'owner' } });
      const req = { params: { id: 'b1' }, user: { role: 'user', _id: 'intruder' } };
      const res = mockRes();
      const next = jest.fn();
      await authorizeBookingAccess(req, res, next);
      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });

    it('lets a user access their own booking', async () => {
      const booking = { user: { _id: 'owner' } };
      withBooking(booking);
      const req = { params: { id: 'b1' }, user: { role: 'user', _id: 'owner' } };
      const res = mockRes();
      const next = jest.fn();
      await authorizeBookingAccess(req, res, next);
      expect(req.booking).toBe(booking);
      expect(next).toHaveBeenCalledTimes(1);
    });
  });

  describe('authorizeReviewAccess', () => {
    const withReview = (review) =>
      Review.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(review) });

    it('returns 404 when the review does not exist', async () => {
      withReview(null);
      const res = mockRes();
      const next = jest.fn();
      await authorizeReviewAccess({ params: { id: 'r1' }, user: { role: 'user' } }, res, next);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    it('lets staff moderate any review', async () => {
      const review = { user: { _id: 'someone' } };
      withReview(review);
      const req = { params: { id: 'r1' }, user: { role: 'staff', _id: 's1' } };
      const res = mockRes();
      const next = jest.fn();
      await authorizeReviewAccess(req, res, next);
      expect(req.review).toBe(review);
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('blocks a user from accessing a review they do not own', async () => {
      withReview({ user: { _id: 'owner' } });
      const req = { params: { id: 'r1' }, user: { role: 'user', _id: 'intruder' } };
      const res = mockRes();
      const next = jest.fn();
      await authorizeReviewAccess(req, res, next);
      expect(res.status).toHaveBeenCalledWith(403);
    });
  });

  describe('optionalAuth', () => {
    it('continues without a user when no token is supplied', async () => {
      const req = { headers: {} };
      const res = mockRes();
      const next = jest.fn();
      await optionalAuth(req, res, next);
      expect(req.user).toBeUndefined();
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('attaches the user when a valid token is supplied', async () => {
      const user = { _id: 'u1' };
      jest.spyOn(jwt, 'verify').mockReturnValue({ id: 'u1' });
      User.findById.mockResolvedValue(user);
      const req = { headers: { authorization: 'Bearer good' } };
      const res = mockRes();
      const next = jest.fn();
      await optionalAuth(req, res, next);
      expect(req.user).toBe(user);
      expect(next).toHaveBeenCalledTimes(1);
    });

    it('continues without failing when the token is invalid', async () => {
      jest.spyOn(jwt, 'verify').mockImplementation(() => {
        throw new Error('bad token');
      });
      const req = { headers: { authorization: 'Bearer bad' } };
      const res = mockRes();
      const next = jest.fn();
      await optionalAuth(req, res, next);
      expect(req.user).toBeUndefined();
      expect(next).toHaveBeenCalledTimes(1);
    });
  });
});
