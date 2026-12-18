export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ success: false, error: 'Method not allowed' });

  const title = String(req.query.title || '').trim().slice(0, 160);
  const artist = String(req.query.artist || '').trim().slice(0, 120);
  const query = String(req.query.q || '').trim().slice(0, 180);
  const duration = Number(req.query.duration) || 0;
  if (!title && !query) return res.status(400).json({ success: false, error: 'Parameter title atau q wajib diisi.' });

  const headers = { Accept: 'application/json', 'User-Agent': 'YTPlay/1.0' };
  try {
    let track: any = null;
    if (title && artist) {
      const exact = new URL('https://lrclib.net/api/get');
      exact.searchParams.set('track_name', title);
      exact.searchParams.set('artist_name', artist);
      if (duration > 0) exact.searchParams.set('duration', String(Math.round(duration)));
      const response = await fetch(exact, { headers, signal: AbortSignal.timeout(10000) });
      if (response.ok) track = await response.json();
    }
    if (!track) {
      const search = new URL('https://lrclib.net/api/search');
      search.searchParams.set('q', query || [title, artist].filter(Boolean).join(' '));
      const response = await fetch(search, { headers, signal: AbortSignal.timeout(10000) });
      if (response.ok) {
        const items: any = await response.json();
        track = Array.isArray(items) ? items.find((item: any) => item && (item.syncedLyrics || item.plainLyrics || item.instrumental)) : null;
      }
    }
    if (!track) return res.status(200).json({ found: false, provider: { name: 'LRCLIB', url: 'https://lrclib.net' } });
    return res.status(200).json({
      found: true,
      instrumental: Boolean(track.instrumental),
      trackName: track.trackName || track.name || title,
      artistName: track.artistName || artist,
      albumName: track.albumName || '',
      duration: Number(track.duration) || 0,
      syncedLyrics: track.syncedLyrics || '',
      plainLyrics: track.plainLyrics || '',
      provider: { name: 'LRCLIB', url: 'https://lrclib.net', license: 'Katalog lirik terbuka LRCLIB' }
    });
  } catch (error: any) {
    return res.status(502).json({ success: false, error: error?.message || 'Gagal mengambil lirik.' });
  }
}
