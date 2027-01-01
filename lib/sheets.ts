/**
 * Frontend-only stub for saving a traveller's mobile number to a Google Sheet.
 *
 * To wire this up for real:
 * 1. In the destination Google Sheet, open Extensions > Apps Script and deploy
 *    a `doPost(e)` handler as a Web App (Execute as: Me, Who has access: Anyone
 *    with the link) that appends `JSON.parse(e.postData.contents)` as a row.
 * 2. Paste the deployed Web App URL below into APPS_SCRIPT_URL.
 * 3. Uncomment the fetch() call in saveMobileNumberToSheet and remove the
 *    simulated delay.
 */
const APPS_SCRIPT_URL = ""; // TODO: paste the client's deployed Apps Script Web App URL here

export async function saveMobileNumberToSheet(mobile: string): Promise<{ ok: boolean }> {
  if (!APPS_SCRIPT_URL) {
    console.log("[sheets stub] Would save mobile number to Google Sheet:", mobile);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true };
  }

  // const res = await fetch(APPS_SCRIPT_URL, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ mobile, loggedInAt: new Date().toISOString() }),
  // });
  // return { ok: res.ok };

  return { ok: true };
}
