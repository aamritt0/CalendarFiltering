import 'dotenv/config'; // Only needed if using .env locally
import ical from "ical";
import fetch from "node-fetch";

export default async function handler(req: any, res: any) {
  try {
    // Get the calendar URL from the environment variable
    const calendarUrl = process.env.CALENDAR_URL;
    if (!calendarUrl) {
      return res.status(500).json({ error: "CALENDAR_URL not set" });
    }

    // Fetch the .ics file
    const response = await fetch(calendarUrl);
    const icsData = await response.text();

    // Parse the .ics file
    const events = ical.parseICS(icsData);

    // Get the "keyword" query parameter sent from the app
    const { keyword = "" } = req.query;

    // Filter events containing the keyword
    const filtered = Object.values(events).filter((event) => {
      return (
        event.type === "VEVENT" &&
        event.summary &&
        event.summary.toLowerCase().includes(keyword.toLowerCase())
      );
    });

    // Return the filtered events as JSON
    res.status(200).json(filtered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error reading the calendar" });
  }
}
