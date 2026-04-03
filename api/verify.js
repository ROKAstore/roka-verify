export default async function handler(req, res) {
  const { code } = req.query;

if (!code) {
  return res.status(400).json({ error: "Missing code" });
}
const tableName = "ROKA CAPS — EDITION 01";
const baseId = "appiwm5te68pezOtU";
const token = "patMCf3iEEsUH9blH.5882da05102134d4f3c34ace78320f1dccfe7983f18d4c4eab7945e9bd586fc6";

const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(`{CODE}='${code}'`)}`;

const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!data.records || data.records.length === 0) {
    return res.status(404).json({ valid: false });
  }

  const record = data.records[0].fields;

  return res.status(200).json({
    valid: true,
    code: record.CODE,
    owner: record.OWNER,
    registered: record.REGISTERED
  });
}
