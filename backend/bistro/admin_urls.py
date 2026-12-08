from django.urls import path
from . import admin_views

urlpatterns = [
    path('', admin_views.admin_dashboard_overview, name='admin_overview'),
    path('reservations/', admin_views.admin_reservations_view, name='admin_reservations'),
    path('reservations/<str:code>/status/', admin_views.admin_reservation_update_status, name='admin_reservation_status'),
    path('menu/', admin_views.admin_menu_view, name='admin_menu'),
    path('menu/save/', admin_views.admin_menu_item_save, name='admin_menu_save'),
    path('menu/<int:item_id>/delete/', admin_views.admin_menu_item_delete, name='admin_menu_delete'),
    path('customers/', admin_views.admin_customers_view, name='admin_customers'),
    path('settings/', admin_views.admin_settings_view, name='admin_settings'),
]
