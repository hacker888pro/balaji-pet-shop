// Secure server-side Google Business Profile reviews proxy.
// Keep OAuth credentials in environment variables; never expose them in index.html.
const express = require('express');
const { google } = require('googleapis');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const required = ['GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET','GOOGLE_REFRESH_TOKEN','GOOGLE_ACCOUNT_ID','GOOGLE_LOCATION_ID'];
const missing = required.filter(k => !process.env[k]);

app.use(express.static(path.join(__dirname, '..')));
app.get('/api/google-reviews', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
  if (missing.length) return res.status(503).json({ error: 'Server setup is incomplete. Missing: ' + missing.join(', ') });
  try {
    const auth = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
    auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
    const { token } = await auth.getAccessToken();
    if (!token) throw new Error('Google authorization did not return an access token.');
    const parent = `accounts/${encodeURIComponent(process.env.GOOGLE_ACCOUNT_ID)}/locations/${encodeURIComponent(process.env.GOOGLE_LOCATION_ID)}`;
    const endpoint = new URL(`https://mybusiness.googleapis.com/v4/${parent}/reviews`);
    endpoint.searchParams.set('pageSize', '50');
    endpoint.searchParams.set('orderBy', 'updateTime desc');
    if (req.query.pageToken) endpoint.searchParams.set('pageToken', String(req.query.pageToken));
    const upstream = await fetch(endpoint, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' } });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = payload.error?.message || `Google API returned ${upstream.status}`;
      return res.status(upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status).json({ error: message });
    }
    res.json({
      averageRating: payload.averageRating ?? null,
      totalReviewCount: payload.totalReviewCount ?? null,
      reviews: payload.reviews || [],
      nextPageToken: payload.nextPageToken || null
    });
  } catch (err) {
    console.error('Google reviews error:', err.message);
    res.status(502).json({ error: 'Could not retrieve Google reviews. Check the Business Profile API access and server credentials.' });
  }
});

app.get('/health', (_req, res) => res.json({ ok: true, googleReviewsConfigured: missing.length === 0 }));
app.listen(PORT, () => console.log(`Balaji Pet Shop website running on port ${PORT}`));
