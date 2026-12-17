'use strict';

function buildUnsafeHandlers(jobNames) {
  const handlers = [];

  for (var index = 0; index < jobNames.length; index += 1) {
    handlers.push(function handleJob() {
      return 'running:' + jobNames[index];
    });
  }

  return handlers;
}

function buildSafeHandlers(jobNames) {
  const handlers = [];

  for (let index = 0; index < jobNames.length; index += 1) {
    handlers.push(function handleJob() {
      return 'running:' + jobNames[index];
    });
  }

  return handlers;
}

function createJobRunner({ logger = () => {} } = {}) {
  if (typeof logger !== 'function') {
    throw new TypeError('logger must be a function');
  }

  const jobs = new Map();
  let nextId = 1;

  function register(name, handler) {
    if (typeof name !== 'string' || name.length === 0) {
      throw new TypeError('job name is required');
    }
    if (typeof handler !== 'function') {
      throw new TypeError('handler must be a function');
    }

    const id = nextId++;
    jobs.set(id, { id, name, handler, status: 'registered' });
    return id;
  }

  async function run(id, input) {
    const job = jobs.get(id);
    if (!job) throw new Error('unknown job: ' + id);
    if (job.status === 'running') {
      throw new Error('job already running: ' + id);
    }

    job.status = 'running';
    logger({ type: 'job.started', id, name: job.name });

    try {
      const output = await job.handler(input);
      job.status = 'completed';
      logger({ type: 'job.completed', id, name: job.name });
      return output;
    } catch (error) {
      job.status = 'failed';
      logger({
        type: 'job.failed',
        id,
        name: job.name,
        message: error.message
      });
      throw error;
    }
  }

  function inspect(id) {
    const job = jobs.get(id);
    return job ? { id: job.id, name: job.name, status: job.status } : null;
  }

  return { register, run, inspect };
}

module.exports = {
  buildUnsafeHandlers,
  buildSafeHandlers,
  createJobRunner
};
