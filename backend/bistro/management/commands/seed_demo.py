from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from datetime import date, time, timedelta
from bistro.models import SiteInfo, OpeningHour, Category, MenuItem, Reservation

class Command(BaseCommand):
    help = 'Seeds demo data for Ember & Oak'

    def handle(self, *args, **options):
        if SiteInfo.objects.exists():
            self.stdout.write(self.style.WARNING("SiteInfo already exists. Skipping seed."))
            return

        site = SiteInfo.objects.create(
            name="Ember & Oak",
            tagline="Luxury Kenyan Wood-Fired Kitchen & Bar in Karen, Nairobi",
            about="A luxurious culinary sanctuary nestled in the serene greenery of Karen, Nairobi, Kenya. Celebrating rich Kenyan heritage with open-flame cooking, premium prime meats sourced from local highland farms, organic vegetables from Rift Valley growers, and timeless Swahili spices.",
            address="Karen, Nairobi, Kenya",
            phone="+254 20 123 4567",
            email="reservations@emberandoak.co.ke",
            max_party=10,
            seats_per_sitting=40
        )

        # Hours: Monday closed (0); Tue-Thu 17:00-22:00 (1,2,3); Fri-Sat 12:00-23:00 (4,5); Sun 12:00-21:00 (6)
        OpeningHour.objects.create(weekday=0, closed=True)
        OpeningHour.objects.create(weekday=1, opens=time(17,0), closes=time(22,0), closed=False)
        OpeningHour.objects.create(weekday=2, opens=time(17,0), closes=time(22,0), closed=False)
        OpeningHour.objects.create(weekday=3, opens=time(17,0), closes=time(22,0), closed=False)
        OpeningHour.objects.create(weekday=4, opens=time(12,0), closes=time(23,0), closed=False)
        OpeningHour.objects.create(weekday=5, opens=time(12,0), closes=time(23,0), closed=False)
        OpeningHour.objects.create(weekday=6, opens=time(12,0), closes=time(21,0), closed=False)

        c_starters = Category.objects.create(name="Starters", position=1)
        c_mains = Category.objects.create(name="Mains", position=2)
        c_desserts = Category.objects.create(name="Desserts", position=3)
        c_drinks = Category.objects.create(name="Drinks", position=4)

        # Starters
        MenuItem.objects.create(category=c_starters, name="Kenyan Samosas", description="Crispy golden pastry triangles stuffed with spiced minced beef and fresh spring onions, served with a tangy tamarind dip.", price=650, emoji="🥟", tags="Halal", featured=True, position=1)
        MenuItem.objects.create(category=c_starters, name="Viazi Karai", description="Boiled potatoes coated in a spiced turmeric batter, deep-fried to golden perfection and served with fresh coconut chutney.", price=550, emoji="🥔", tags="V,GF", featured=False, position=2)
        MenuItem.objects.create(category=c_starters, name="Bhajia", description="Crispy spiced potato slices coated in gram flour batter, seasoned with authentic Kenyan herbs and served warm with tomato relish.", price=600, emoji="🧅", tags="V,GF", featured=True, position=3)
        MenuItem.objects.create(category=c_starters, name="Kachumbari", description="Freshly diced ripe tomatoes, red onions, cilantro, and chili lime dressing, celebrating crisp local harvests.", price=450, emoji="🥗", tags="VG,GF", featured=False, position=4)

        # Mains
        MenuItem.objects.create(category=c_mains, name="Premium Nyama Choma", description="Slow-roasted prime goat meat over hot oak embers, seasoned with coarse sea salt and traditional spices.", price=1850, emoji="🥩", tags="GF,Signature", featured=True, position=1)
        
        # Add realistic demo customers via reservations
        Reservation.objects.create(name="Wanjiku Mwangi", email="wanjiku.m@gmail.com", phone="+254712345678", res_date=date.today(), res_time=time(19, 0), party_size=2, status="confirmed", code="RES001")
        Reservation.objects.create(name="Otieno Odhiambo", email="otieno.o@outlook.com", phone="+254722987654", res_date=date.today(), res_time=time(20, 0), party_size=4, status="confirmed", code="RES002")
        Reservation.objects.create(name="Fatuma Hassan", email="fatuma.h@yahoo.com", phone="+254110123456", res_date=date.today(), res_time=time(18, 30), party_size=6, status="pending", code="RES003")
        MenuItem.objects.create(category=c_mains, name="Nyama Choma with Ugali and Sukuma Wiki", description="The ultimate Kenyan classic: tender roasted meat served with steaming hot cornmeal ugali and sautéed collard greens.", price=2100, emoji="🍽️", tags="Signature", featured=True, position=2)
        MenuItem.objects.create(category=c_mains, name="Mukimo with Beef Stew", description="Mashed potatoes blended with sweet corn, green peas, and pumpkin leaves, served alongside rich, slow-cooked highland beef stew.", price=1650, emoji="🍲", tags="Comfort", featured=True, position=3)
        MenuItem.objects.create(category=c_mains, name="Swahili Chicken Pilau", description="Fragrant basmati rice cooked in rich coconut milk and aromatic Swahili spices, served with tender chicken and kachumbari.", price=1550, emoji="🍛", tags="Spicy", featured=False, position=4)
        MenuItem.objects.create(category=c_mains, name="Kenyan Beef Pilau", description="Tender beef chunks simmered with whole cloves, cardamom, cinnamon, and spiced rice, served with rich tomato salsa.", price=1450, emoji="🍛", tags="Spicy", featured=False, position=5)
        MenuItem.objects.create(category=c_mains, name="Grilled Whole Tilapia", description="Fresh lake tilapia grilled over live wood coals, basted with garlic, ginger, lemon butter, and herbs.", price=2200, emoji="🐟", tags="GF", featured=True, position=6)
        MenuItem.objects.create(category=c_mains, name="Wet Fry Goat Meat", description="Tender goat chunks pan-seared with ripe tomatoes, bell peppers, garlic, and fresh coriander in a rich savory broth.", price=1750, emoji="🥘", tags="Spicy", featured=False, position=7)
        MenuItem.objects.create(category=c_mains, name="Kienyeji Chicken", description="Authentic free-range indigenous chicken simmered slowly in a rich heritage tomato and onion reduction.", price=2400, emoji="🍗", tags="Traditional", featured=False, position=8)
        MenuItem.objects.create(category=c_mains, name="Githeri Special", description="A nourishing medley of maize and red beans simmered with root vegetables, coconut cream, and fresh herbs.", price=1100, emoji="🫘", tags="V,GF", featured=False, position=9)
        MenuItem.objects.create(category=c_mains, name="Chapati with Beef Stew", description="Flaky, multi-layered golden brown East African flatbread served with rich, slow-simmered highland beef stew.", price=1300, emoji="🫓", tags="Comfort", featured=False, position=10)

        # Desserts
        MenuItem.objects.create(category=c_desserts, name="Mandazi", description="Fluffy, golden-brown East African cardamom-scented fried pastry dusted with powdered sugar.", price=400, emoji="🍩", tags="V", featured=False, position=1)
        MenuItem.objects.create(category=c_desserts, name="Kenyan Coconut Mandazi", description="Rich coconut milk infused mandazi fried to a golden crisp, served warm with honey drizzle.", price=500, emoji="🥥", tags="V", featured=True, position=2)
        MenuItem.objects.create(category=c_desserts, name="Fresh Tropical Fruit Platter", description="An assortment of hand-selected seasonal Kenyan fruits including ripe mango, pineapple, papaya, and watermelon.", price=750, emoji="🍉", tags="VG,GF", featured=False, position=3)

        # Drinks
        MenuItem.objects.create(category=c_drinks, name="Dawa", description="The legendary Kenyan cocktail crafted with vodka, crushed lime, fresh honey, and crushed ice stirred with a wooden dawa stick.", price=950, emoji="🍸", tags="Signature", featured=True, position=1)
        MenuItem.objects.create(category=c_drinks, name="Fresh Passion Juice", description="Pure, refreshing juice squeezed from hand-picked Kenyan highland passion fruits.", price=450, emoji="🍹", tags="VG,GF", featured=False, position=2)
        MenuItem.objects.create(category=c_drinks, name="Tamarind Juice", description="Tangy and refreshing traditional tamarind juice lightly sweetened with natural cane sugar.", price=450, emoji="🧃", tags="VG,GF", featured=False, position=3)
        MenuItem.objects.create(category=c_drinks, name="Kenyan Chai", description="Rich highland black tea brewed with fresh ginger, whole spices, and creamy whole milk.", price=350, emoji="☕", tags="V,GF", featured=True, position=4)
        MenuItem.objects.create(category=c_drinks, name="Fresh Mango Juice", description="Luscious, sweet juice extracted from ripe Kenyan orchard mangoes.", price=450, emoji="🥭", tags="VG,GF", featured=False, position=5)

        # Create upcoming reservations
        today = date.today()
        # Find next open day
        target_date = today
        for i in range(7):
            d = today + timedelta(days=i)
            if d.weekday() != 0: # not monday
                target_date = d
                break

        # Fill almost one sitting (e.g. 35 seats out of 40 at 19:00)
        Reservation.objects.create(code="DEMO01", name="Kipchoge Mwaniki", email="kipchoge.mwaniki@example.co.ke", phone="+254712345678", res_date=target_date, res_time=time(19, 0), party=8, notes="Window table please", status="confirmed")
        Reservation.objects.create(code="DEMO02", name="Amondi Otieno", email="amondi.otieno@example.co.ke", phone="+254722456789", res_date=target_date, res_time=time(19, 0), party=10, notes="Celebrating anniversary", status="confirmed")
        Reservation.objects.create(code="DEMO03", name="Wangari Maina", email="wangari.maina@example.co.ke", phone="+254733987654", res_date=target_date, res_time=time(19, 0), party=10, notes="", status="confirmed")
        Reservation.objects.create(code="DEMO04", name="Barasa Wekesa", email="barasa.wekesa@example.co.ke", phone="+254734567890", res_date=target_date, res_time=time(19, 0), party=7, notes="High chair needed", status="confirmed")

        # Other slots
        next_day = target_date + timedelta(days=1)
        Reservation.objects.create(code="DEMO05", name="Mutua Kyalo", email="mutua.kyalo@example.co.ke", phone="+254701234567", res_date=next_day, res_time=time(20, 0), party=4, notes="", status="confirmed")
        Reservation.objects.create(code="DEMO06", name="Mwanamisi Salim", email="mwanamisi.salim@example.co.ke", phone="+254718890123", res_date=next_day, res_time=time(18, 30), party=2, notes="Quiet corner", status="confirmed")

        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin12345')

        self.stdout.write(self.style.SUCCESS("Successfully seeded Ember & Oak demo data."))
