const router = require('express').Router();
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/auth');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Public: all jobs (?q=search)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.q) {
      const rx = new RegExp(escapeRegex(req.query.q), 'i');
      filter.$or = [{ title: rx }, { company: rx }];
    }
    res.json(await Job.find(filter).sort('-createdAt'));
  } catch (e) { next(e); }
});

// Admin sees every job, a company sees only its own
router.get('/manage/list', protect, authorize('admin', 'company'), async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { postedBy: req.user._id };
    res.json(await Job.find(filter).sort('-createdAt'));
  } catch (e) { next(e); }
});

router.post('/', protect, authorize('admin', 'company'), async (req, res, next) => {
  try {
    const { title, company, description, jd, ppo, location, package: pay, type, minCgpa, deadline } = req.body;
    res.status(201).json(
      await Job.create({ title, company: company || req.user.name, description, jd, ppo, location, package: pay, type, minCgpa, deadline: deadline || undefined, postedBy: req.user._id })
    );
  } catch (e) { next(e); }
});

router.delete('/:id', protect, authorize('admin', 'company'), async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (req.user.role === 'company' && String(job.postedBy) !== String(req.user._id))
      return res.status(403).json({ message: 'You can delete only your own jobs' });
    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (e) { next(e); }
});

module.exports = router;
