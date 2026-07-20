const express = require('express');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/contact
// @desc    Send contact form message
// @access  Public
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').optional().matches(/^[6-9]\d{9}$/).withMessage('Please provide a valid 10-digit phone number'),
  body('subject').trim().isLength({ min: 2, max: 100 }).withMessage('Subject must be between 2 and 100 characters'),
  body('message').trim().isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters'),
  body('type').optional().isIn(['inquiry', 'complaint', 'suggestion', 'booking-help', 'other']).withMessage('Invalid inquiry type')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, phone, subject, message, type = 'inquiry' } = req.body;

    // Create contact entry (you can save to database if needed)
    const contactEntry = {
      name,
      email,
      phone,
      subject,
      message,
      type,
      createdAt: new Date(),
      status: 'pending'
    };

    // Send email notification
    let emailSent = false;
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('Contact form email not sent: EMAIL_USER/EMAIL_PASS not configured');
    } else {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: `"${name}" <${email}>`,
        to: process.env.EMAIL_USER || 'info@kumarancastle.com',
        subject: `Contact Form: ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
              <h1 style="color: white; margin: 0;">Sri Kumaran Castle Inn</h1>
              <p style="color: rgba(255,255,255,0.8); margin: 5px 0;">Contact Form Submission</p>
            </div>
            
            <div style="background: #f9f9f9; padding: 30px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #333; margin-top: 0;">Contact Information</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; font-weight: bold; width: 120px;">Name:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd;">${email}</td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd;">${phone}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; font-weight: bold;">Type:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; text-transform: capitalize;">${type}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd; font-weight: bold;">Subject:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #ddd;">${subject}</td>
                </tr>
              </table>
              
              <h3 style="color: #333; margin-top: 20px;">Message</h3>
              <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #667eea;">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>
            
            <div style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
              <p>This message was sent from the Sri Kumaran Castle Inn website contact form.</p>
              <p>Received: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);

      // Send confirmation email to the user
      const confirmationMailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Thank you for contacting Sri Kumaran Castle Inn',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
              <h1 style="color: white; margin: 0;">Sri Kumaran Castle Inn</h1>
              <p style="color: rgba(255,255,255,0.8); margin: 5px 0;">Thank You for Your Message</p>
            </div>
            
            <div style="background: #f9f9f9; padding: 30px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #333; margin-top: 0;">Dear ${name},</h2>
              <p style="color: #666; line-height: 1.6;">
                Thank you for contacting Sri Kumaran Castle Inn. We have received your message and will get back to you as soon as possible.
              </p>
              
              <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #667eea; margin: 20px 0;">
                <h3 style="color: #333; margin-top: 0;">Your Message:</h3>
                <p style="color: #666; margin: 10px 0;"><strong>Subject:</strong> ${subject}</p>
                <p style="color: #666; margin: 10px 0;"><strong>Message:</strong></p>
                <div style="background: #f5f5f5; padding: 10px; border-radius: 3px;">
                  ${message.replace(/\n/g, '<br>')}
                </div>
              </div>
              
              <p style="color: #666; line-height: 1.6;">
                Our team will review your message and respond within 24 hours. For urgent matters, please call us at:
              </p>
              
              <div style="text-align: center; margin: 20px 0;">
                <a href="tel:+911234567890" style="background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                  +91-1234567890
                </a>
              </div>
            </div>
            
            <div style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
              <p>Sri Kumaran Castle Inn | Thiruchengode, Tamil Nadu</p>
              <p>www.kumarancastle.com | info@kumarancastle.com</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(confirmationMailOptions);

      emailSent = true;
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Continue even if email fails, but log the error and report the
      // degraded state back to the caller instead of silently claiming success.
    }
    }

    res.status(201).json({
      success: true,
      emailSent,
      message: emailSent
        ? 'Your message has been sent successfully. We will get back to you soon!'
        : 'Your message has been received, but we could not send an email confirmation. Our team will still follow up with you.',
      data: {
        contact: contactEntry
      }
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error sending message'
    });
  }
});

// @route   GET /api/contact/messages
// @desc    Get all contact messages (Admin/Staff only)
// @access  Private (Admin/Staff only)
router.get('/messages', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query (you would typically save contacts to a database)
    const query = {};
    
    if (type) {
      query.type = type;
    }

    if (status) {
      query.status = status;
    }

    // For now, return empty array since we're not persisting contacts
    // In a real implementation, you would save to a Contact model and query here

    res.json({
      success: true,
      data: {
        messages: [],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: 0,
          pages: 0
        }
      }
    });
  } catch (error) {
    console.error('Get contact messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching contact messages'
    });
  }
});

module.exports = router;
