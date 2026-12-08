export default async function handler(req, res) {
  const cookies = req.headers?.cookie || '';
  const isOwnerCookie = cookies.includes('sergio_dono=1');
  const wantsCount = req.query?.modo === 'contar' && !isOwnerCookie;
  const action = wantsCount ? 'hit' : 'get';

  const namespace = 'sergiolima-reforma-rural';
  const pagina = req.query?.pagina === 'alugueis' ? 'visitas-alugueis-v1' : 'visitas-v2';
  const url = `https://abacus.jasoncameron.dev/${action}/${namespace}/${pagina}`;

  try {
    const upstream = await fetch(url, {
      headers: { Accept: 'application/json' }
    });

    res.setHeader('Cache-Control', 'no-store');

    if (upstream.status === 404) {
      return res.status(200).json({ value: 0, ok: true });
    }

    if (!upstream.ok) {
      return res.status(200).json({ value: 0, ok: false });
    }

    const data = await upstream.json();
    return res.status(200).json({
      value: typeof data.value === 'number' ? data.value : 0,
      ok: true
    });
  } catch {
    return res.status(200).json({ value: 0, ok: false });
  }
}
