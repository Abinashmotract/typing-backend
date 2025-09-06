// controllers/typingTestController.js
import User from "../models/User.js";

// Add this to your backend controllers/typingTestController.js
export const saveTestResult = async (req, res) => {
  try {
    const userId = req.user._id;
    const { wpm, accuracy, errors, totalChars, duration } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Update user statistics
    user.testsCompleted += 1;
    user.totalWords += Math.floor(totalChars / 5); // Approximate words (5 chars per word)
    user.totalErrors += errors;
    user.totalCharsTyped += totalChars;

    // Update highest WPM
    if (wpm > user.highestWPM) {
      user.highestWPM = wpm;
    }

    // Update average WPM (weighted average)
    user.averageWPM =
      (user.averageWPM * (user.testsCompleted - 1) + wpm) / user.testsCompleted;

    // Update average accuracy
    user.totalAccuracy =
      (user.totalAccuracy * (user.testsCompleted - 1) + accuracy) /
      user.testsCompleted;

    // Add to test history
    user.testHistory.push({
      wpm,
      accuracy,
      errors,
      totalChars,
      duration,
    });

    // Keep only the last 100 tests to prevent unlimited growth
    if (user.testHistory.length > 100) {
      user.testHistory = user.testHistory.slice(-100);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Test results saved successfully",
      stats: {
        testsCompleted: user.testsCompleted,
        highestWPM: user.highestWPM,
        averageWPM: user.averageWPM,
        totalAccuracy: user.totalAccuracy,
        totalWords: user.totalWords,
        totalErrors: user.totalErrors,
        totalCharsTyped: user.totalCharsTyped,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

export const getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId).select(
      "testsCompleted highestWPM averageWPM totalAccuracy totalWords totalErrors totalCharsTyped testHistory name email createdAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        joinDate: user.createdAt,
        stats: {
          testsCompleted: user.testsCompleted,
          highestWPM: user.highestWPM,
          averageWPM: user.averageWPM,
          accuracy: user.totalAccuracy,
          totalWords: user.totalWords,
          totalErrors: user.totalErrors,
          totalCharsTyped: user.totalCharsTyped,
          testHistory: user.testHistory,
        },
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

