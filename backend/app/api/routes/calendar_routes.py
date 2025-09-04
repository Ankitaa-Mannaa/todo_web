import requests
from fastapi import APIRouter, HTTPException
from icalendar import Calendar
from datetime import datetime

router = APIRouter(prefix="/calendar", tags=["Calendar"])

# Example ICS feed: India holidays
ICS_URL = "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics"

@router.get("/events")
def get_calendar_events(year: int = datetime.now().year):
    """ 
    Fetch Google Calendar ICS feed and return JSON events for the given year.
    Default = current year.
    """
    try:
        res = requests.get(ICS_URL, timeout=10)
        res.raise_for_status()
    except requests.RequestException as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch calendar feed: {str(e)}")

    try:
        cal = Calendar.from_ical(res.text)
        events = []
        for component in cal.walk():
            if component.name == "VEVENT":
                start = component.get("dtstart").dt
                summary = str(component.get("summary"))

                # filter by year
                if isinstance(start, datetime) and start.year == year:
                    # always return UTC midnight timestamp
                    events.append({
                        "date": start.strftime("%Y-%m-%dT00:00:00Z"),
                        "summary": summary
                    })
                elif hasattr(start, "year") and start.year == year:
                    events.append({
                        "date": start.strftime("%Y-%m-%dT00:00:00Z"),
                        "summary": summary
                    })
        return {"events": events}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error parsing calendar feed: {str(e)}")
