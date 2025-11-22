const express = require('express');
const router = express.Router();
const Poll = require('./models/Poll');

// GET all polls
router.get('/polls', async (req, res) => {
    try {
        const polls = await Poll.find().sort({ createdAt: -1 });
        res.json(polls);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// GET single poll
router.get('/polls/:id', async (req, res) => {
    try {
        const poll = await Poll.findOne({ id: req.params.id });
        if (!poll) return res.status(404).json({ error: 'Poll not found' });
        res.json(poll);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// CREATE poll
router.post('/polls', async (req, res) => {
    const { question, options } = req.body;
    if (!question || !options || !Array.isArray(options) || options.length < 2) {
        return res.status(400).json({ error: 'Invalid input' });
    }

    try {
        const newPoll = new Poll({
            question,
            options: options.map(opt => ({ text: opt }))
        });

        await newPoll.save();
        res.status(201).json({ id: newPoll.id });
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// VOTE on poll
router.post('/polls/:id/vote', async (req, res) => {
    const { optionId } = req.body;
    try {
        const poll = await Poll.findOne({ id: req.params.id });
        if (!poll) return res.status(404).json({ error: 'Poll not found' });

        const option = poll.options.id(optionId);
        if (!option) return res.status(400).json({ error: 'Option not found' });

        option.votes += 1;
        poll.totalVotes += 1;

        await poll.save();
        res.json(poll);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
