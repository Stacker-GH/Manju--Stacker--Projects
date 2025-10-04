from django.db import models
from django.contrib.auth.models import User

class Asset(models.Model):
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('retired', 'Retired'),
        ('maintenance', 'In Maintenance'),
    ]
    
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    serial_number = models.CharField(max_length=50, unique=True)
    purchase_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='assets')

    def __str__(self):
        return self.name
