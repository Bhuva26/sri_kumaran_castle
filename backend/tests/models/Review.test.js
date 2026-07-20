const Review = require('../../src/models/Review');

const validReviewData = () => ({
  user: '507f1f77bcf86cd799439011',
  room: '507f1f77bcf86cd799439012',
  booking: '507f1f77bcf86cd799439013',
  rating: { overall: 4 },
  title: 'Great stay',
  comment: 'Loved the room and the service.',
});

describe('Review model', () => {
  describe('validation', () => {
    it('accepts a valid review', () => {
      const review = new Review(validReviewData());
      expect(review.validateSync()).toBeUndefined();
    });

    it('requires an overall rating, title and comment', () => {
      const review = new Review({
        user: '507f1f77bcf86cd799439011',
        room: '507f1f77bcf86cd799439012',
        booking: '507f1f77bcf86cd799439013',
      });
      const errors = review.validateSync().errors;
      expect(errors['rating.overall']).toBeDefined();
      expect(errors.title).toBeDefined();
      expect(errors.comment).toBeDefined();
    });

    it('rejects an overall rating above 5', () => {
      const review = new Review({ ...validReviewData(), rating: { overall: 6 } });
      expect(review.validateSync().errors['rating.overall']).toBeDefined();
    });

    it('rejects an overall rating below 1', () => {
      const review = new Review({ ...validReviewData(), rating: { overall: 0 } });
      expect(review.validateSync().errors['rating.overall']).toBeDefined();
    });

    it('defaults moderation status to "approved" and isPublic to true', () => {
      const review = new Review(validReviewData());
      expect(review.moderation.status).toBe('approved');
      expect(review.isPublic).toBe(true);
    });
  });

  describe('markHelpful', () => {
    it('adds a new user and increments the helpful count', async () => {
      const review = new Review(validReviewData());
      review.save = jest.fn().mockResolvedValue(review);
      const userId = '507f1f77bcf86cd799439099';

      await review.markHelpful(userId);

      expect(review.helpful.count).toBe(1);
      expect(review.helpful.users.map(String)).toContain(userId);
      expect(review.save).toHaveBeenCalledTimes(1);
    });

    it('does not double-count a user who already marked it helpful', async () => {
      const userId = '507f1f77bcf86cd799439099';
      const review = new Review({ ...validReviewData(), helpful: { count: 1, users: [userId] } });
      review.save = jest.fn().mockResolvedValue(review);

      await review.markHelpful(userId);

      expect(review.helpful.count).toBe(1);
      expect(review.save).not.toHaveBeenCalled();
    });
  });

  describe('addResponse', () => {
    it('stores the response content, author and timestamp', async () => {
      const review = new Review(validReviewData());
      review.save = jest.fn().mockResolvedValue(review);
      const respondedBy = '507f1f77bcf86cd799439011';

      await review.addResponse('Thank you for staying with us!', respondedBy);

      expect(review.response.content).toBe('Thank you for staying with us!');
      expect(String(review.response.respondedBy)).toBe(respondedBy);
      expect(review.response.respondedAt).toBeInstanceOf(Date);
      expect(review.save).toHaveBeenCalledTimes(1);
    });
  });
});
