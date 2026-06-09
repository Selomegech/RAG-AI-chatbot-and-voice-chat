// Code node for: tool_check_showing_availability
// Place AFTER the Google Calendar "Availability" node.
// Returns open 60-minute slots within business hours for the requested date.
//
// Addis Ababa is UTC+3 (EAT), no daylight saving — offset is always +03:00.

const trigger = $('Execute Workflow Trigger').item.json;
const preferredDate = trigger.preferred_date;      // 'YYYY-MM-DD'
const propertyId    = trigger.property_id;

// The Google Calendar Availability node returns busy intervals. Its exact
// shape can vary by n8n version, so we handle the common ones defensively.
const avail = $input.first().json;
let busy = [];
if (Array.isArray(avail.busy)) {
  busy = avail.busy;                               // [{ start, end }, ...]
} else if (avail.calendars) {
  for (const cal of Object.values(avail.calendars)) {
    if (cal && Array.isArray(cal.busy)) busy = busy.concat(cal.busy);
  }
} else if (Array.isArray(avail)) {
  // Some versions return an array of busy items directly
  busy = avail.filter(x => x.start && x.end);
}

const OFFSET    = '+03:00';
const startHour = 9;   // first slot 09:00
const endHour   = 18;  // last slot starts 17:00, ends 18:00
const slotMs    = 60 * 60 * 1000;

const freeSlots = [];
for (let h = startHour; h < endHour; h++) {
  const hh        = String(h).padStart(2, '0');
  const slotStart = new Date(`${preferredDate}T${hh}:00:00${OFFSET}`);
  const slotEnd   = new Date(slotStart.getTime() + slotMs);

  const overlaps = busy.some(b => {
    const bs = new Date(b.start);
    const be = new Date(b.end);
    return slotStart < be && slotEnd > bs;         // standard interval overlap
  });

  if (!overlaps) {
    freeSlots.push({
      start_iso: slotStart.toISOString(),
      label: `${hh}:00`,
    });
  }
}

return [{
  json: {
    property_id: propertyId,
    date: preferredDate,
    free_slots: freeSlots,
    has_availability: freeSlots.length > 0,
  },
}];
