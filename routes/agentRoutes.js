const express = require('express');
const router = express.Router();
const { handleAgentRequest, getAllLogs, getLogById } = require('../controllers/agentController');

router.post('/run', handleAgentRequest);
router.get('/logs', getAllLogs);
router.get('/logs/:requestId', getLogById);

module.exports = router;