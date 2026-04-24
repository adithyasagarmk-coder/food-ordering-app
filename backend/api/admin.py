from django.contrib import admin
from .models import Food, Order, OrderItem, Hotel, ProductOption

class ProductOptionInline(admin.TabularInline):
    model = ProductOption
    extra = 1

@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "price", "is_available", "created_at")
    list_filter = ("is_available",)
    search_fields = ("name", "description")
    inlines = [ProductOptionInline]
    ordering = ("-created_at",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "status", "total_amount", "created_at")
    list_filter = ("status",)
    search_fields = ("id", "user__username")
    ordering = ("-created_at",)


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ("id", "order", "food", "quantity", "unit_price")
    list_filter = ("food",)
    search_fields = ("order__id", "food__name")


@admin.register(Hotel)
class HotelAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "address", "created_at")
    list_filter = ("address",)
    search_fields = ("name", "address")
    filter_horizontal = ("foods",)
    ordering = ("-created_at",)
