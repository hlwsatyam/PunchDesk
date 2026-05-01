import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

let cachedClient = null;

async function getDb() {
  if (cachedClient) return cachedClient.db(process.env.DB_NAME || 'punchdesk');
  const client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  cachedClient = client;
  return client.db(process.env.DB_NAME || 'punchdesk');
}

async function handle(request, { params }) {
  const slug = (params?.path || []).join('/');
  const method = request.method;

  try {
    if (method === 'GET' && slug === 'health') {
      return NextResponse.json({ ok: true, service: 'punchdesk-api', time: new Date().toISOString() });
    }

    if (method === 'POST' && slug === 'contact') {
      const body = await request.json();
      const { name, email, message } = body || {};
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'name, email, message required' }, { status: 400 });
      }
      const db = await getDb();
      const doc = { id: uuidv4(), name, email, message, createdAt: new Date().toISOString() };
      await db.collection('contact_submissions').insertOne(doc);
      return NextResponse.json({ ok: true, id: doc.id });
    }

    if (method === 'POST' && slug === 'newsletter') {
      const body = await request.json();
      const { email } = body || {};
      if (!email) return NextResponse.json({ error: 'email required' }, { status: 400 });
      const db = await getDb();
      const doc = { id: uuidv4(), email, createdAt: new Date().toISOString() };
      await db.collection('newsletter_subscribers').updateOne(
        { email },
        { $setOnInsert: doc },
        { upsert: true }
      );
      return NextResponse.json({ ok: true });
    }

    if (method === 'GET' && slug === 'submissions') {
      const db = await getDb();
      const items = await db.collection('contact_submissions').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray();
      return NextResponse.json({ items });
    }

    return NextResponse.json({ error: 'Not found', slug, method }, { status: 404 });
  } catch (e) {
    console.error('API error:', e);
    return NextResponse.json({ error: 'Internal server error', detail: String(e?.message || e) }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
