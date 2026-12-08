import random
import string
from datetime import datetime, timedelta, time
from django.utils import timezone
from .models import SiteInfo, OpeningHour, Reservation

def make_code():
    chars = string.ascii_uppercase + string.digits
    while True:
        code = "".join(random.choices(chars, k=6))
        if not Reservation.objects.filter(code=code).exists():
            return code

def time_to_minutes(t):
    return t.hour * 60 + t.minute

def minutes_to_time(m):
    h = (m // 60) % 24
    mi = m % 60
    return time(h, mi)

def generate_slots(opens, closes):
    slots = []
    start_m = time_to_minutes(opens)
    end_m = time_to_minutes(closes) - 90
    curr = start_m
    while curr <= end_m:
        slots.append(minutes_to_time(curr).strftime("%H:%M"))
        curr += 30
    return slots

def get_availability_data(date_obj, party_num):
    site = SiteInfo.objects.first()
    if not site:
        site = SiteInfo.objects.create()

    weekday = date_obj.weekday()
    try:
        oh = OpeningHour.objects.get(weekday=weekday)
    except OpeningHour.DoesNotExist:
        return {"date": date_obj.strftime("%Y-%m-%d"), "party": party_num, "open": False, "slots": []}

    if oh.closed or not oh.opens or not oh.closes:
        return {"date": date_obj.strftime("%Y-%m-%d"), "party": party_num, "open": False, "slots": []}

    raw_slots = generate_slots(oh.opens, oh.closes)
    reservations = Reservation.objects.filter(res_date=date_obj, status="confirmed")

    now = timezone.localtime()
    is_today = (date_obj == now.date())
    current_minutes = now.hour * 60 + now.minute

    slots_out = []
    for s_str in raw_slots:
        s_time = datetime.strptime(s_str, "%H:%M").time()
        s_min = time_to_minutes(s_time)

        # check if 60 mins from now (if today)
        if is_today and s_min < current_minutes + 60:
            slots_out.append({"time": s_str, "available": False})
            continue

        used_seats = 0
        for r in reservations:
            r_min = time_to_minutes(r.res_time)
            if abs(s_min - r_min) < 90:
                used_seats += r.party

        available = (used_seats + party_num <= site.seats_per_sitting)
        slots_out.append({"time": s_str, "available": available})

    return {"date": date_obj.strftime("%Y-%m-%d"), "party": party_num, "open": True, "slots": slots_out}
