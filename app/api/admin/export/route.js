import { listLeads } from "../../../../lib/sheetsClient";
import { toCsv } from "../../../../lib/csv";

const COLUMNS = [
  { key: "createdAt", label: "Created At" },
  { key: "status", label: "Status" },
  { key: "firstName", label: "First Name" },
  { key: "lastName", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "cityState", label: "City/State" },
  { key: "discipline", label: "Discipline" },
  { key: "disciplineOther", label: "Discipline (Other)" },
  { key: "portfolioLink", label: "Portfolio/Instagram" },
  { key: "referralCode", label: "Referral Code" },
  { key: "howHeard", label: "How Heard" },
  { key: "emailOptIn", label: "Email Opt-In" },
  { key: "workStatement", label: "Work Statement" },
  { key: "interestArea", label: "Interest Area" },
  { key: "paidAt", label: "Paid At" },
  { key: "refundFlag", label: "Refund Pending" },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = (searchParams.get("status") || "").trim();
  const discipline = (searchParams.get("discipline") || "").trim();
  const city = (searchParams.get("city") || "").trim().toLowerCase();

  try {
    const data = await listLeads();
    let rows = data.rows || [];

    if (status) {
      rows = rows.filter((r) => r.status === status);
    }
    if (discipline) {
      rows = rows.filter((r) => r.discipline === discipline);
    }
    if (city) {
      rows = rows.filter((r) => (r.cityState || "").toLowerCase().includes(city));
    }

    const csv = toCsv(rows, COLUMNS);

    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-export.csv"`,
      },
    });
  } catch (err) {
    console.error("admin export failed", err);
    return new Response("Could not export the leads.", { status: 502 });
  }
}
