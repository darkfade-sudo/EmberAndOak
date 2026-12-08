from datetime import date, time, timedelta
from django.test import TestCase, Client
from django.contrib.auth.models import User
from .models import SiteInfo, OpeningHour, Category, MenuItem, Reservation
from .booking import generate_slots

class BistroTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        SiteInfo.objects.create(name="Ember & Oak", max_party=10, seats_per_sitting=20)
        # Weekday 1 (Tuesday) open 17:00 to 22:00
        OpeningHour.objects.create(weekday=1, opens=time(17, 0), closes=time(22, 0), closed=False)
        # Weekday 2 (Wednesday) closed
        OpeningHour.objects.create(weekday=2, closed=True)

        self.cat = Category.objects.create(name="Mains", position=1)
        self.item_avail = MenuItem.objects.create(category=self.cat, name="Steak", description="Good", price=25.00, available=True)
        self.item_unavail = MenuItem.objects.create(category=self.cat, name="Soup", description="Old", price=10.00, available=False)

    def test_slots_stop_90_mins_before_closing(self):
        slots = generate_slots(time(17, 0), time(22, 0))
        # 17:00 to 20:30 inclusive
        self.assertIn("20:30", slots)
        self.assertNotIn("21:00", slots)

    def test_closed_weekday_returns_open_false(self):
        # find a Wednesday date
        d = date.today()
        while d.weekday() != 2:
            d += timedelta(days=1)
        res = self.client.get(f"/api/availability/?date={d.strftime('%Y-%m-%d')}&party=2")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertFalse(data["open"])
        self.assertEqual(data["slots"], [])

    def test_full_sitting_makes_overlapping_slots_unavailable(self):
        d = date.today()
        while d.weekday() != 1:
            d += timedelta(days=1)
        
        # Book 20 seats at 18:00 (full sitting)
        Reservation.objects.create(
            code="ABC123", name="Tester", email="t@t.com",
            res_date=d, res_time=time(18, 0), party=20, status="confirmed"
        )

        res = self.client.get(f"/api/availability/?date={d.strftime('%Y-%m-%d')}&party=2")
        data = res.json()
        # 18:00 slot should be unavailable
        slot_18 = next(s for s in data["slots"] if s["time"] == "18:00")
        self.assertFalse(slot_18["available"])

    def test_cancelling_frees_seats(self):
        d = date.today()
        while d.weekday() != 1:
            d += timedelta(days=1)

        r = Reservation.objects.create(
            code="XYZ789", name="Tester", email="t@t.com",
            res_date=d, res_time=time(18, 0), party=20, status="confirmed"
        )
        r.status = "cancelled"
        r.save()

        res = self.client.get(f"/api/availability/?date={d.strftime('%Y-%m-%d')}&party=2")
        data = res.json()
        slot_18 = next(s for s in data["slots"] if s["time"] == "18:00")
        self.assertTrue(slot_18["available"])

    def test_past_date_returns_400(self):
        past_date = (date.today() - timedelta(days=5)).strftime("%Y-%m-%d")
        res = self.client.get(f"/api/availability/?date={past_date}&party=2")
        self.assertEqual(res.status_code, 400)

    def test_party_larger_than_max_returns_400(self):
        d = date.today()
        while d.weekday() != 1:
            d += timedelta(days=1)
        res = self.client.get(f"/api/availability/?date={d.strftime('%Y-%m-%d')}&party=15")
        self.assertEqual(res.status_code, 400)

    def test_booking_lookup_needs_matching_email(self):
        d = date.today()
        r = Reservation.objects.create(
            code="LOOKUP", name="Alice", email="alice@example.com",
            res_date=d, res_time=time(18, 0), party=2, status="confirmed"
        )
        res = self.client.get(f"/api/reservations/LOOKUP/?email=wrong@example.com")
        self.assertEqual(res.status_code, 404)

        res2 = self.client.get(f"/api/reservations/LOOKUP/?email=alice@example.com")
        self.assertEqual(res2.status_code, 200)

    def test_menu_groups_and_hides_unavailable(self):
        res = self.client.get("/api/menu/")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        items = data["categories"][0]["items"]
        item_names = [i["name"] for i in items]
        self.assertIn("Steak", item_names)
        self.assertNotIn("Soup", item_names)

    def test_admin_views_require_staff(self):
        res = self.client.get("/admin/")
        # Should redirect to login
        self.assertEqual(res.status_code, 302)

        user = User.objects.create_user(username="admin", password="password", is_staff=True)
        self.client.force_login(user)
        res2 = self.client.get("/admin/")
        self.assertEqual(res2.status_code, 200)
