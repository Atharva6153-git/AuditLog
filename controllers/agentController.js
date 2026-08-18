const { v4: uuidv4 } = require('uuid');
const { runAgent } = require('../services/agentService');
const AuditLog = require('../models/AuditLog');

async function handleAgentRequest(req, res) {
  const { userRequest } = req.body;

  if (!userRequest) {
    return res.status(400).json({ error: 'userRequest is required' });
  }

  const requestId = uuidv4();
  const startTime = Date.now();

  try {
    const agentResult = await runAgent(userRequest);
    const executionTimeMs = Date.now() - startTime;

    const log = await AuditLog.create({
      requestId,
      userRequest,
      toolUsed: agentResult.toolUsed,
      dataAccessed: agentResult.dataAccessed,
      decision: agentResult.decision,
      reasoning: agentResult.reasoning,
      finalOutput: agentResult.finalOutput,
      status: 'success',
      executionTimeMs
    });

    res.status(200).json({
      requestId,
      result: agentResult,
      executionTimeMs
    });

  } catch (err) {
    const executionTimeMs = Date.now() - startTime;

    await AuditLog.create({
      requestId,
      userRequest,
      decision: 'error',
      reasoning: err.message,
      finalOutput: 'Request failed',
      status: 'failed',
      executionTimeMs
    });

    res.status(500).json({ error: err.message, requestId });
  }
}

async function getAllLogs(req, res) {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getLogById(req, res) {
  try {
    const log = await AuditLog.findOne({ requestId: req.params.requestId });
    if (!log) return res.status(404).json({ error: 'Log not found' });
    res.status(200).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { handleAgentRequest, getAllLogs, getLogById };