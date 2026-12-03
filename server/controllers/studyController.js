import User from '../models/User.js';

export const toggleBookmark = async (req, res) => {
  try {
    const { itemType, itemId, title, slug } = req.body;
    const user = await User.findById(req.user._id);
    const existingIdx = user.bookmarks.findIndex(
      (b) => b.itemType === itemType && String(b.itemId) === String(itemId)
    );

    if (existingIdx >= 0) {
      user.bookmarks.splice(existingIdx, 1);
    } else {
      user.bookmarks.push({ itemType, itemId, title, slug });
    }

    await user.save();
    res.json({ bookmarks: user.bookmarks, bookmarked: existingIdx < 0 });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update bookmark', error: error.message });
  }
};

export const saveNote = async (req, res) => {
  try {
    const { itemType, itemId, content } = req.body;
    const user = await User.findById(req.user._id);
    const existing = user.notes.find(
      (n) => n.itemType === itemType && String(n.itemId) === String(itemId)
    );

    if (existing) {
      existing.content = content;
      existing.updatedAt = new Date();
    } else {
      user.notes.push({ itemType, itemId, content });
    }

    await user.save();
    res.json({ notes: user.notes });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save note', error: error.message });
  }
};

export const toggleUnderstood = async (req, res) => {
  try {
    const { sectionKey } = req.body;
    const user = await User.findById(req.user._id);
    const idx = user.progress.completedSections.indexOf(sectionKey);

    if (idx >= 0) {
      user.progress.completedSections.splice(idx, 1);
    } else {
      user.progress.completedSections.push(sectionKey);
    }

    await user.save();
    res.json({
      completedSections: user.progress.completedSections,
      understood: idx < 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update progress', error: error.message });
  }
};

export const recordView = async (req, res) => {
  try {
    const { itemType, itemId, title, slug } = req.body;
    const user = await User.findById(req.user._id);

    user.progress.recentlyViewed = [
      { itemType, itemId, title, slug, viewedAt: new Date() },
      ...user.progress.recentlyViewed.filter(
        (v) => !(v.itemType === itemType && String(v.itemId) === String(itemId))
      ),
    ].slice(0, 10);

    // Update daily streak
    const today = new Date().toDateString();
    const last = user.streak.lastStudyDate ? new Date(user.streak.lastStudyDate).toDateString() : null;
    if (last !== today) {
      user.streak.current += 1;
      if (user.streak.current > user.streak.longest) {
        user.streak.longest = user.streak.current;
      }
      user.streak.lastStudyDate = new Date();
    }

    await user.save();
    res.json({ recentlyViewed: user.progress.recentlyViewed, streak: user.streak });
  } catch (error) {
    res.status(500).json({ message: 'Failed to record view', error: error.message });
  }
};

export const saveQuizResult = async (req, res) => {
  try {
    const { surgeryId, score, total } = req.body;
    const user = await User.findById(req.user._id);
    user.quizHistory.push({ surgeryId, score, total, completedAt: new Date() });

    if (score === total && total > 0 && !user.badges.includes('Quiz Ace')) {
      user.badges.push('Quiz Ace');
    }
    if (!user.progress.completedSurgeries.includes(surgeryId)) {
      user.progress.completedSurgeries.push(surgeryId);
    }

    await user.save();
    res.json({ quizHistory: user.quizHistory, badges: user.badges });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save quiz result', error: error.message });
  }
};

export const getStudyData = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      bookmarks: user.bookmarks,
      notes: user.notes,
      completedSections: user.progress.completedSections,
      recentlyViewed: user.progress.recentlyViewed,
      streak: user.streak,
      badges: user.badges,
      quizHistory: user.quizHistory,
      studyMinutes: user.progress.studyMinutes,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load study data', error: error.message });
  }
};
