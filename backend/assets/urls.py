from django.urls import path
from .views import AssetListCreateView, AssetRetrieveUpdateDestroyView

urlpatterns = [
    path('assets/', AssetListCreateView.as_list),
    path('assets/<int:pk>/', AssetRetrieveUpdateDestroyView.as_view()),
]