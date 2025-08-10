// This runs ONLY on the server side
export default async function handler(req, res) {
  try {
    const backendRes = await fetch('http://backend:8000/api/inventory'); // adjust to your backend
    if (!backendRes.ok) throw new Error(`Backend returned ${backendRes.status}`);

    const data = await backendRes.json();
    res.status(200).json(data); // ✅ send to frontend
  } catch (err) {
    console.error("Error fetching inventory:", err);
    res.status(500).json({ error: "Failed to fetch inventory" });
  }
}
