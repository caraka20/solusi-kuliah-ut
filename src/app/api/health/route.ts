export function GET() {
  return Response.json({ status: "ok", service: "jasatugas", timestamp: new Date().toISOString() });
}
