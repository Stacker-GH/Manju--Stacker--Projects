from django.urls import path
from .views import AssetListCreateView, AssetRetrieveUpdateDestroyView

urlpatterns = [
    path('', AssetListCreateView.as_view(), name='asset-list'),
    path('assets/<int:pk>/', AssetRetrieveUpdateDestroyView.as_view(), name='asset-detail'),
]