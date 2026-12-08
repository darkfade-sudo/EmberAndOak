from django.contrib import admin
from .models import SiteInfo, OpeningHour, Category, MenuItem, Reservation

@admin.action(description='Mark selected reservations as cancelled')
def cancel_reservations(modeladmin, request, queryset):
    queryset.update(status='cancelled')

class MenuItemInline(admin.TabularInline):
    model = MenuItem
    extra = 1

@admin.register(SiteInfo)
class SiteInfoAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'max_party', 'seats_per_sitting')

@admin.register(OpeningHour)
class OpeningHourAdmin(admin.ModelAdmin):
    list_display = ('weekday', 'opens', 'closes', 'closed')

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'position')
    inlines = [MenuItemInline]

@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'featured', 'available', 'position')
    list_filter = ('category', 'available', 'featured')
    search_fields = ('name', 'description')

@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ('code', 'name', 'email', 'res_date', 'res_time', 'party', 'status')
    list_filter = ('res_date', 'status')
    search_fields = ('code', 'name', 'email', 'phone')
    actions = [cancel_reservations]
