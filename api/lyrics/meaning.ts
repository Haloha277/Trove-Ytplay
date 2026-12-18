import { generateSongMeaning } from '../../server/lyrics-ai.ts';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!title) return res.status(400).json({ success: false, errorCode: 'INVALID_SONG_TITLE', error: 'Judul lagu wajib diisi.' });
    const meaning = await generateSongMeaning({
      title,
      artist: typeof body.artist === 'string' ? body.artist : '',
      album: typeof body.album === 'string' ? body.album : '',
      lyricsText: typeof body.lyricsText === 'string' ? body.lyricsText : '',
      targetLang: typeof body.targetLang === 'string' ? body.targetLang : 'id'
    });
    return res.status(200).json({ success: true, meaning });
  } catch (error: any) {
    return res.status(503).json({ success: false, errorCode: 'SONG_MEANING_UNAVAILABLE', error: error?.message || 'Analisis makna lagu belum tersedia.' });
  }
}
