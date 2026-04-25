export default async function handler(req, res) {
  const url = req.query.url;
  if (!url) return res.status(400).send('آدرس رو وارد کن');

  try {
    const response = await fetch(url);
    const data = await response.text();
    res.setHeader('Content-Type', response.headers.get('Content-Type'));
    res.send(data);
  } catch (err) {
    res.status(500).send('خطا: ' + err.message);
  }
}
