export default async function handler(req, res) {
  const a = 123;
  const { path, method = "GET", body } = req.body;

  const response = await fetch(`https://www.strava.com/api/v3/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.STRAVA_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: method !== "GET" ? JSON.stringify(body) : undefined,
  });

  const data = await response.text();

  res.status(response.status).send(data);
}
