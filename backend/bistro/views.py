import json
from datetime import datetime, date
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.core.mail import send_mail
from .models import SiteInfo, OpeningHour, Category, MenuItem, Reservation
from .booking import make_code, get_availability_data, time_to_minutes, minutes_to_time

def get_site_info_obj():
    site = SiteInfo.objects.first()
    if not site:
        site = SiteInfo.objects.create()
    return site

@csrf_exempt
@require_http_methods(["GET"])
def site_view(request):
    site = get_site_info_obj()
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    hours_list = []
    for i in range(7):
        try:
            oh = OpeningHour.objects.get(weekday=i)
            hours_list.append({
                "weekday": i,
                "day": days[i],
                "opens": oh.opens.strftime("%H:%M") if oh.opens and not oh.closed else "",
                "closes": oh.closes.strftime("%H:%M") if oh.closes and not oh.closed else "",
                "closed": oh.closed or not oh.opens
            })
        except OpeningHour.DoesNotExist:
            hours_list.append({
                "weekday": i,
                "day": days[i],
                "opens": "",
                "closes": "",
                "closed": True
            })

    data = {
        "name": site.name,
        "tagline": site.tagline,
        "about": site.about,
        "address": site.address,
        "phone": site.phone,
        "email": site.email,
        "max_party": site.max_party,
        "hours": hours_list
    }
    return JsonResponse(data)

@csrf_exempt
@require_http_methods(["GET"])
def menu_view(request):
    categories = Category.objects.all()
    cats_out = []
    for cat in categories:
        items = MenuItem.objects.filter(category=cat, available=True)
        items_out = []
        for item in items:
            tags_list = [t.strip() for t in item.tags.split(",") if t.strip()]
            items_out.append({
                "id": item.id,
                "name": item.name,
                "description": item.description,
                "price": float(item.price),
                "emoji": item.emoji,
                "tags": tags_list,
                "featured": item.featured
            })
        cats_out.append({
            "id": cat.id,
            "name": cat.name,
            "items": items_out
        })
    return JsonResponse({"categories": cats_out})

@csrf_exempt
@require_http_methods(["GET"])
def availability_view(request):
    date_str = request.GET.get("date")
    party_str = request.GET.get("party")

    if not date_str or not party_str:
        return JsonResponse({"error": "Missing date or party"}, status=400)

    try:
        d = datetime.strptime(date_str, "%Y-%m-%d").date()
        party = int(party_str)
    except ValueError:
        return JsonResponse({"error": "Malformed date or party"}, status=400)

    today = date.today()
    max_date = today.replace(day=today.day) # approximate, or 60 days
    # calculate 60 days ahead properly
    delta_days = (d - today).days
    if delta_days < 0 or delta_days > 60:
        return JsonResponse({"error": "Date must be between today and 60 days ahead"}, status=400)

    site = get_site_info_obj()
    if party < 1 or party > site.max_party:
        return JsonResponse({"error": f"Party size must be between 1 and {site.max_party}"}, status=400)

    data = get_availability_data(d, party)
    return JsonResponse(data)

@csrf_exempt
@require_http_methods(["POST"])
def reservation_create_view(request):
    try:
        body = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    name = body.get("name", "").strip()
    email = body.get("email", "").strip()
    phone = body.get("phone", "").strip()
    date_str = body.get("date", "").strip()
    time_str = body.get("time", "").strip()
    party_raw = body.get("party")
    notes = body.get("notes", "").strip()

    import re
    phone_pattern = re.compile(r'^(\+254|0)[71][0-9]{8}$')

    if not name:
        return JsonResponse({"error": "Name is required"}, status=400)
    if not email or "@" not in email or "." not in email:
        return JsonResponse({"error": "Valid email is required"}, status=400)
    if not phone or not phone_pattern.match(phone.replace(" ", "")):
        return JsonResponse({"error": "Valid Kenyan phone number is required (e.g., +254712345678 or 0712345678)"}, status=400)
    if not date_str or not time_str or party_raw is None:
        return JsonResponse({"error": "Missing booking details"}, status=400)

    try:
        d = datetime.strptime(date_str, "%Y-%m-%d").date()
        party = int(party_raw)
    except ValueError:
        return JsonResponse({"error": "Invalid date or party"}, status=400)

    site = get_site_info_obj()
    if party < 1 or party > site.max_party:
        return JsonResponse({"error": f"Party size must be between 1 and {site.max_party}"}, status=400)

    # Validate slot availability
    avail = get_availability_data(d, party)
    if not avail["open"]:
        return JsonResponse({"error": "Restaurant is closed on this date"}, status=400)

    slot_ok = False
    for s in avail["slots"]:
        if s["time"] == time_str and s["available"]:
            slot_ok = True
            break

    if not slot_ok:
        return JsonResponse({"error": "That time is no longer available"}, status=400)

    code = make_code()
    res = Reservation.objects.create(
        code=code,
        name=name,
        email=email,
        phone=phone,
        res_date=d,
        res_time=datetime.strptime(time_str, "%H:%M").time(),
        party=party,
        notes=notes,
        status="confirmed"
    )

    send_mail(
        subject=f"Reservation Confirmation - Ember & Oak ({code})",
        message=f"Hi {name},\n\nYour table for {party} on {date_str} at {time_str} is confirmed.\nBooking code: {code}\n\nThank you!",
        from_email=site.email,
        recipient_list=[email],
        fail_silently=True
    )

    data = {
        "code": res.code,
        "name": res.name,
        "email": res.email,
        "phone": res.phone,
        "date": res.res_date.strftime("%Y-%m-%d"),
        "time": res.res_time.strftime("%H:%M"),
        "party": res.party,
        "notes": res.notes,
        "status": res.status
    }
    return JsonResponse(data, status=201)

@csrf_exempt
@require_http_methods(["GET"])
def reservation_detail_view(request, code):
    email = request.GET.get("email", "").strip()
    if not email:
        return JsonResponse({"error": "Email required"}, status=400)

    try:
        res = Reservation.objects.filter(code__iexact=code, email__iexact=email).first()
        if not res:
            return JsonResponse({"error": "Booking not found"}, status=404)
        data = {
            "code": res.code,
            "name": res.name,
            "email": res.email,
            "phone": res.phone,
            "date": res.res_date.strftime("%Y-%m-%d"),
            "time": res.res_time.strftime("%H:%M"),
            "party": res.party,
            "notes": res.notes,
            "status": res.status
        }
        return JsonResponse(data)
    except Exception:
        return JsonResponse({"error": "Booking not found"}, status=404)

@csrf_exempt
@require_http_methods(["POST"])
def reservation_cancel_view(request, code):
    try:
        body = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    email = body.get("email", "").strip()
    if not email:
        return JsonResponse({"error": "Email required"}, status=400)

    res = Reservation.objects.filter(code__iexact=code, email__iexact=email).first()
    if not res:
        return JsonResponse({"error": "Booking not found"}, status=404)

    res.status = "cancelled"
    res.save()

    data = {
        "code": res.code,
        "name": res.name,
        "email": res.email,
        "phone": res.phone,
        "date": res.res_date.strftime("%Y-%m-%d"),
        "time": res.res_time.strftime("%H:%M"),
        "party": res.party,
        "notes": res.notes,
        "status": res.status
    }
    return JsonResponse(data)
