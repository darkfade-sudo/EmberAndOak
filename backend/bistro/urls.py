from django.urls import path
from . import views

urlpatterns = [
    path('site/', views.site_view, name='site_view'),
    path('menu/', views.menu_view, name='menu_view'),
    path('availability/', views.availability_view, name='availability_view'),
    path('reservations/', views.reservation_create_view, name='reservation_create'),
    path('reservations/<str:code>/', views.reservation_detail_view, name='reservation_detail'),
    path('reservations/<str:code>/cancel/', views.reservation_cancel_view, name='reservation_cancel'),
]
