import json
from datetime import date, datetime, time
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.admin.views.decorators import staff_member_required
from django.http import JsonResponse, HttpResponse
from django.db.models import Count, Sum, Q
from .models import SiteInfo, OpeningHour, Category, MenuItem, Reservation

@staff_member_required
def admin_dashboard_overview(request):
    today = date.today()
    total_reservations = Reservation.objects.count()
    todays_reservations = Reservation.objects.filter(res_date=today).count()
    pending_reservations = Reservation.objects.filter(status='pending').count()
    confirmed_reservations = Reservation.objects.filter(status='confirmed').count()
    total_menu_items = MenuItem.objects.count()
    recent_reservations = Reservation.objects.order_by('-created_at')[:10]
    site = SiteInfo.objects.first()

    customers_map = {}
    for r in Reservation.objects.order_by('-created_at'):
        if r.email not in customers_map:
            customers_map[r.email] = {
                'name': r.name,
                'email': r.email,
                'phone': r.phone,
                'total_bookings': 0,
                'last_visit': r.res_date
            }
        customers_map[r.email]['total_bookings'] += 1

    customers = list(customers_map.values())[:10]

    context = {
        'total_reservations': total_reservations,
        'todays_reservations': todays_reservations,
        'pending_reservations': pending_reservations,
        'confirmed_reservations': confirmed_reservations,
        'total_menu_items': total_menu_items,
        'recent_reservations': recent_reservations,
        'customers': customers,
        'site': site,
        'today': today,
        'active_tab': 'overview'
    }
    return render(request, 'bistro/admin/overview.html', context)

@staff_member_required
def admin_reservations_view(request):
    status_filter = request.GET.get('status', '')
    date_filter = request.GET.get('date', '')
    search_query = request.GET.get('q', '').strip()

    reservations = Reservation.objects.all().order_by('-res_date', '-res_time')
    if status_filter:
        reservations = reservations.filter(status=status_filter)
    if date_filter:
        reservations = reservations.filter(res_date=date_filter)
    if search_query:
        reservations = reservations.filter(
            Q(name__icontains=search_query) |
            Q(phone__icontains=search_query) |
            Q(code__icontains=search_query) |
            Q(email__icontains=search_query)
        )

    context = {
        'reservations': reservations,
        'status_filter': status_filter,
        'date_filter': date_filter,
        'search_query': search_query,
        'active_tab': 'reservations'
    }
    return render(request, 'bistro/admin/reservations.html', context)

@staff_member_required
def admin_reservation_update_status(request, code):
    if request.method == 'POST':
        new_status = request.POST.get('status')
        res = get_object_or_404(Reservation, code=code)
        if new_status in ['pending', 'confirmed', 'rejected', 'cancelled']:
            res.status = new_status
            res.save()
    return redirect('admin_reservations')

@staff_member_required
def admin_menu_view(request):
    categories = Category.objects.all()
    items = MenuItem.objects.all()
    context = {
        'categories': categories,
        'items': items,
        'active_tab': 'menu'
    }
    return render(request, 'bistro/admin/menu.html', context)

@staff_member_required
def admin_menu_item_save(request):
    if request.method == 'POST':
        item_id = request.POST.get('item_id')
        name = request.POST.get('name')
        category_id = request.POST.get('category')
        description = request.POST.get('description')
        price = request.POST.get('price')
        emoji = request.POST.get('emoji', '🍽️')
        tags = request.POST.get('tags', '')
        available = request.POST.get('available') == 'on'
        featured = request.POST.get('featured') == 'on'

        category = get_object_or_404(Category, id=category_id)

        if item_id:
            item = get_object_or_404(MenuItem, id=item_id)
            item.name = name
            item.category = category
            item.description = description
            item.price = price
            item.emoji = emoji
            item.tags = tags
            item.available = available
            item.featured = featured
            item.save()
        else:
            MenuItem.objects.create(
                category=category,
                name=name,
                description=description,
                price=price,
                emoji=emoji,
                tags=tags,
                available=available,
                featured=featured
            )
    return redirect('admin_menu')

@staff_member_required
def admin_menu_item_delete(request, item_id):
    item = get_object_or_404(MenuItem, id=item_id)
    item.delete()
    return redirect('admin_menu')

@staff_member_required
def admin_customers_view(request):
    search_query = request.GET.get('q', '').strip()
    customers_map = {}
    for r in Reservation.objects.order_by('-res_date'):
        if r.email not in customers_map:
            customers_map[r.email] = {
                'name': r.name,
                'email': r.email,
                'phone': r.phone,
                'bookings': [],
                'total_spend_approx': 0
            }
        customers_map[r.email]['bookings'].append(r)

    customers = list(customers_map.values())
    if search_query:
        customers = [
            c for c in customers 
            if search_query.lower() in c['name'].lower() 
            or search_query.lower() in c['email'].lower()
            or search_query.lower() in c['phone'].lower()
        ]

    context = {
        'customers': customers,
        'search_query': search_query,
        'active_tab': 'customers'
    }
    return render(request, 'bistro/admin/customers.html', context)

@staff_member_required
def admin_settings_view(request):
    site, created = SiteInfo.objects.get_or_create(
        defaults={
            'name': 'Ember & Oak',
            'tagline': 'Luxury Kenyan Restaurant',
            'about': 'A premier dining experience celebrating fine Kenyan and wood-fired gastronomy in Karen, Nairobi.',
            'address': 'Karen Road, Karen, Nairobi, Kenya',
            'phone': '+254 712 345 678',
            'email': 'reservations@emberandoak.co.ke'
        }
    )
    if request.method == 'POST':
        site.name = request.POST.get('name', site.name)
        site.tagline = request.POST.get('tagline', site.tagline)
        site.about = request.POST.get('about', site.about)
        site.address = request.POST.get('address', site.address)
        site.phone = request.POST.get('phone', site.phone)
        site.email = request.POST.get('email', site.email)
        site.save()
        return redirect('admin_settings')

    context = {
        'site': site,
        'active_tab': 'settings'
    }
    return render(request, 'bistro/admin/settings.html', context)
