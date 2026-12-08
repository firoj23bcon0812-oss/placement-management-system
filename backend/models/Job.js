const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    description: { type: String, required: true },
    jd: String, // detailed job description (responsibilities, skills)
    ppo: { type: String, default: 'Not applicable' }, // pre-placement offer info
    location: String,
    package: String,
    type: { type: String, enum: ['Full-time', 'Internship', 'Part-time'], default: 'Full-time' },
    eligibleBranches: [String],
    minCgpa: { type: Number, default: 0 },
    deadline: Date,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
