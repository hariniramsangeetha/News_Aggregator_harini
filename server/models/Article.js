const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  url: { type: String, required: true },
  urlToImage: String,
  publishedAt: String,
  source: String,
  savedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional – if you add users
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);