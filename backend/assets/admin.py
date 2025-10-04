from django.contrib import admin
from .models import Asset

@admin.register(Asset)
class AssetAdmin(admin.ModelAdmin):
    list_display = ('name', 'serial_number', 'status', 'purchase_date', 'owner')
    list_filter = ('status', 'purchase_date', 'owner')
    search_fields = ('name', 'serial_number')