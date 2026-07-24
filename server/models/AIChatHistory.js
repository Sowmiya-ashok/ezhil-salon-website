const mongoose = require('mongoose');

const aiChatHistorySchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  role: { type: String, enum: ['user', 'model'], required: true },
  message: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('AIChatHistory', aiChatHistorySchema);
