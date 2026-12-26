import express from 'express';
import cors from 'cors';
import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'leads.json');
const ALLOWED_STATUSES = ['New', 'Contacted', 'Qualified', 'Converted'];
const ALLOWED_SOURCES = ['Website', 'Referral', 'Social Media', 'Advertisement', 'Other'];

app.use(cors());
app.use(express.json({ limit: '20kb' }));

async function readLeads() {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function writeLeads(leads) {
  await writeFile(DATA_FILE, `${JSON.stringify(leads, null, 2)}\n`, 'utf8');
}

function validateLead(input, { partial = false } = {}) {
  const errors = {};
  const fields = ['name', 'email', 'phone', 'company', 'source', 'status'];

  for (const field of fields) {
    if (!partial || Object.hasOwn(input, field)) {
      const value = input[field];
      if (typeof value !== 'string' || !value.trim()) {
        errors[field] = `${field} is required.`;
      }
    }
  }

  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (input.phone && !/^[0-9+()\-\s]{7,18}$/.test(input.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (input.status && !ALLOWED_STATUSES.includes(input.status)) {
    errors.status = `Status must be one of: ${ALLOWED_STATUSES.join(', ')}.`;
  }
  if (input.source && !ALLOWED_SOURCES.includes(input.source)) {
    errors.source = `Source must be one of: ${ALLOWED_SOURCES.join(', ')}.`;
  }
  return errors;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Mini CRM API is running.' });
});

app.get('/api/leads', async (req, res, next) => {
  try {
    const { q = '', status = '' } = req.query;
    const query = String(q).trim().toLowerCase();
    const leads = await readLeads();
    const filtered = leads.filter((lead) => {
      const searchable = `${lead.name} ${lead.email} ${lead.company}`.toLowerCase();
      const matchesQuery = !query || searchable.includes(query);
      const matchesStatus = !status || lead.status === status;
      return matchesQuery && matchesStatus;
    });
    res.json({ data: filtered, count: filtered.length });
  } catch (error) {
    next(error);
  }
});

app.get('/api/leads/:id', async (req, res, next) => {
  try {
    const leads = await readLeads();
    const lead = leads.find((item) => item.id === req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found.' });
    return res.json({ data: lead });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/leads', async (req, res, next) => {
  try {
    const errors = validateLead(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Please correct the form fields.', errors });
    }

    const leads = await readLeads();
    const lead = {
      id: randomUUID(),
      name: req.body.name.trim(),
      email: req.body.email.trim().toLowerCase(),
      phone: req.body.phone.trim(),
      company: req.body.company.trim(),
      source: req.body.source,
      status: req.body.status,
      createdAt: new Date().toISOString()
    };
    leads.unshift(lead);
    await writeLeads(leads);
    return res.status(201).json({ message: 'Lead created successfully.', data: lead });
  } catch (error) {
    return next(error);
  }
});

app.patch('/api/leads/:id', async (req, res, next) => {
  try {
    const errors = validateLead(req.body, { partial: true });
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Please correct the submitted fields.', errors });
    }

    const leads = await readLeads();
    const index = leads.findIndex((item) => item.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Lead not found.' });

    const allowed = ['name', 'email', 'phone', 'company', 'source', 'status'];
    const updates = Object.fromEntries(
      Object.entries(req.body)
        .filter(([key, value]) => allowed.includes(key) && typeof value === 'string')
        .map(([key, value]) => [key, value.trim()])
    );
    leads[index] = { ...leads[index], ...updates };
    await writeLeads(leads);
    return res.json({ message: 'Lead updated successfully.', data: leads[index] });
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/leads/:id', async (req, res, next) => {
  try {
    const leads = await readLeads();
    const remaining = leads.filter((item) => item.id !== req.params.id);
    if (remaining.length === leads.length) {
      return res.status(404).json({ message: 'Lead not found.' });
    }
    await writeLeads(remaining);
    return res.json({ message: 'Lead deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/stats', async (_req, res, next) => {
  try {
    const leads = await readLeads();
    const stats = {
      total: leads.length,
      new: leads.filter((lead) => lead.status === 'New').length,
      contacted: leads.filter((lead) => lead.status === 'Contacted').length,
      qualified: leads.filter((lead) => lead.status === 'Qualified').length,
      converted: leads.filter((lead) => lead.status === 'Converted').length
    };
    res.json({ data: stats });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Unexpected server error. Please try again.' });
});

app.listen(PORT, () => {
  console.log(`Mini CRM API listening on http://localhost:${PORT}`);
});
