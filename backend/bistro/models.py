from django.db import models

class SiteInfo(models.Model):
    name = models.CharField(max_length=100, default="Ember & Oak")
    tagline = models.CharField(max_length=200, default="Wood-fired cooking, slow evenings")
    about = models.TextField(default="A rustic sanctuary dedicated to open flames and hyper-seasonal ingredients.")
    address = models.CharField(max_length=200, default="Whispering Pines Estate, Gigiri, Nairobi")
    phone = models.CharField(max_length=50, default="+254 700 123 456")
    email = models.CharField(max_length=100, default="hello@emberandoak.example")
    max_party = models.IntegerField(default=10)
    seats_per_sitting = models.IntegerField(default=40)

    def __str__(self):
        return self.name

class OpeningHour(models.Model):
    weekday = models.IntegerField(unique=True) # 0 = Monday, 6 = Sunday
    opens = models.TimeField(null=True, blank=True)
    closes = models.TimeField(null=True, blank=True)
    closed = models.BooleanField(default=False)

    def __str__(self):
        days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        if self.closed:
            return f"{days[self.weekday]}: Closed"
        return f"{days[self.weekday]}: {self.opens} - {self.closes}"

class Category(models.Model):
    name = models.CharField(max_length=100)
    position = models.IntegerField(default=0)

    class Meta:
        ordering = ['position', 'name']

    def __str__(self):
        return self.name

class MenuItem(models.Model):
    category = models.ForeignKey(Category, related_name='items', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    description = models.TextField()
    price = models.DecimalField(max_digits=6, decimal_places=2)
    emoji = models.CharField(max_length=10, default="🍽️")
    tags = models.CharField(max_length=100, blank=True) # comma separated V, VG, GF, Spicy
    featured = models.BooleanField(default=False)
    available = models.BooleanField(default=True)
    position = models.IntegerField(default=0)

    class Meta:
        ordering = ['position', 'name']

    def __str__(self):
        return self.name

class Reservation(models.Model):
    code = models.CharField(max_length=6, unique=True)
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True)
    res_date = models.DateField()
    res_time = models.TimeField()
    party = models.IntegerField()
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, default="confirmed") # confirmed, cancelled
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} - {self.name} ({self.res_date} {self.res_time})"
