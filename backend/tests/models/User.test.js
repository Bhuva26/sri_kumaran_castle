const bcrypt = require('bcryptjs');
const User = require('../../src/models/User');

const validUserData = () => ({
  name: 'John Doe',
  email: 'John.Doe@Example.com',
  password: 'secret123',
  phone: '9876543210',
});

describe('User model', () => {
  describe('validation', () => {
    it('accepts a valid user', () => {
      const user = new User(validUserData());
      expect(user.validateSync()).toBeUndefined();
    });

    it('lowercases the email', () => {
      const user = new User(validUserData());
      expect(user.email).toBe('john.doe@example.com');
    });

    it('defaults role to "user" and isVerified to false', () => {
      const user = new User(validUserData());
      expect(user.role).toBe('user');
      expect(user.isVerified).toBe(false);
    });

    it('requires name, email, password and phone', () => {
      const user = new User({});
      const errors = user.validateSync().errors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.password).toBeDefined();
      expect(errors.phone).toBeDefined();
    });

    it('rejects an invalid email format', () => {
      const user = new User({ ...validUserData(), email: 'not-an-email' });
      expect(user.validateSync().errors.email).toBeDefined();
    });

    it('rejects a password shorter than 6 characters', () => {
      const user = new User({ ...validUserData(), password: '123' });
      expect(user.validateSync().errors.password).toBeDefined();
    });

    it('rejects a phone number that does not match the Indian mobile pattern', () => {
      const user = new User({ ...validUserData(), phone: '12345' });
      expect(user.validateSync().errors.phone).toBeDefined();
    });

    it('rejects a name longer than 50 characters', () => {
      const user = new User({ ...validUserData(), name: 'a'.repeat(51) });
      expect(user.validateSync().errors.name).toBeDefined();
    });

    it('rejects a role outside the allowed enum', () => {
      const user = new User({ ...validUserData(), role: 'superadmin' });
      expect(user.validateSync().errors.role).toBeDefined();
    });
  });

  describe('comparePassword', () => {
    it('delegates to bcrypt.compare with the stored hash', async () => {
      const spy = jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
      const user = new User({ ...validUserData(), password: 'hashed-value' });

      const result = await user.comparePassword('plain');

      expect(spy).toHaveBeenCalledWith('plain', 'hashed-value');
      expect(result).toBe(true);
    });

    it('returns false when bcrypt reports a mismatch', async () => {
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);
      const user = new User(validUserData());
      await expect(user.comparePassword('wrong')).resolves.toBe(false);
    });
  });

  describe('toJSON', () => {
    it('removes sensitive fields from the serialised output', () => {
      const user = new User(validUserData());
      user.verificationToken = 'vtoken';
      user.resetPasswordToken = 'rtoken';
      user.resetPasswordExpire = new Date();

      const json = user.toJSON();

      expect(json.password).toBeUndefined();
      expect(json.verificationToken).toBeUndefined();
      expect(json.resetPasswordToken).toBeUndefined();
      expect(json.resetPasswordExpire).toBeUndefined();
      expect(json.name).toBe('John Doe');
      expect(json.email).toBe('john.doe@example.com');
    });
  });

  describe('findByEmailWithPassword', () => {
    it('queries by email and explicitly selects the password field', () => {
      const select = jest.fn().mockReturnValue('query');
      const findOne = jest.spyOn(User, 'findOne').mockReturnValue({ select });

      const result = User.findByEmailWithPassword('a@b.com');

      expect(findOne).toHaveBeenCalledWith({ email: 'a@b.com' });
      expect(select).toHaveBeenCalledWith('+password');
      expect(result).toBe('query');
    });
  });
});
