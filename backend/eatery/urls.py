from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('django-admin/', admin.site.urls),
    path('api/', include('bistro.urls')),
    path('admin/', include('bistro.admin_urls')),
]
