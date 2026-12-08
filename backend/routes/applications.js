const router = require('express').Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/auth');

// Company may only touch applicants of its own jobs; admin may touch all.
const canManage = (user, job) => user.role === 'admin' || String(job.postedBy) === String(user._id);

router.get('/mine', protect, authorize('student'), async (req, res, next) => {
  try {
    res.json(await Application.find({ student: req.user._id }).populate('job').sort('-createdAt'));
  } catch (e) { next(e); }
});

router.get('/stats/summary', protect, authorize('admin'), async (req, res, next) => {
  try {
    const [jobs, applications, selected] = await Promise.all([
      Job.countDocuments(),
      Application.countDocuments(),
      Application.countDocuments({ status: 'selected' })
    ]);
    res.json({ jobs, applications, selected });
  } catch (e) { next(e); }
});

router.get('/job/:jobId', protect, authorize('admin', 'company'), async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (!canManage(req.user, job)) return res.status(403).json({ message: 'Not your job' });
    res.json(await Application.find({ job: job._id }).populate('student', 'name email branch year cgpa'));
  } catch (e) { next(e); }
});

router.patch('/:id/status', protect, authorize('admin', 'company'), async (req, res, next) => {
  try {
    const app = await Application.findById(req.params.id).populate('job');
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (!canManage(req.user, app.job)) return res.status(403).json({ message: 'Not your job' });
    app.status = req.body.status;
    await app.save();
    res.json(app);
  } catch (e) { next(e); }
});

router.post('/:jobId', protect, authorize('student'), async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.deadline && job.deadline < new Date())
      return res.status(400).json({ message: 'Application deadline has passed' });
    if (job.minCgpa && (req.user.cgpa || 0) < job.minCgpa)
      return res.status(403).json({ message: `Minimum CGPA ${job.minCgpa} required` });
    res.status(201).json(await Application.create({ job: job._id, student: req.user._id }));
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: 'Already applied' });
    next(e);
  }
});

module.exports = router;
