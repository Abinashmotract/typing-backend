import mongoose from 'mongoose';

const typingTestSchema = new mongoose.Schema({
  wpm: { type: Number, required: true },
  accuracy: { type: Number, required: true },
  errors: { type: Number, required: true },
  totalChars: { type: Number, required: true },
  duration: { type: Number, required: true }, // in seconds
  testDate: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    otp: { type: String },
    otpExpiry: { type: Date },
    isOtpVerified: { type: Boolean, default: false },
    profileImage: { type: String },
    
    // Typing statistics fields
    testsCompleted: { type: Number, default: 0 },
    highestWPM: { type: Number, default: 0 },
    averageWPM: { type: Number, default: 0 },
    totalAccuracy: { type: Number, default: 0 },
    totalWords: { type: Number, default: 0 },
    totalErrors: { type: Number, default: 0 },
    totalCharsTyped: { type: Number, default: 0 },
    
    // Array of individual test results
    testHistory: [typingTestSchema]
}, { timestamps: true });

export default mongoose.model('User', userSchema);