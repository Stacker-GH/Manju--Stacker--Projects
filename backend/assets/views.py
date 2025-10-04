from rest_framework import generics, filters
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.pagination import PageNumberPagination
from .models import Asset
from .serializers import AssetSerializer
from django.db.models import Q

class StandardPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class AssetListCreateView(generics.ListCreateAPIView):
    serializer_class = AssetSerializer
    pagination_class = StandardPagination
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter, filters.SearchFilter]
    filterset_fields = ['status']
    ordering_fields = ['name', 'purchase_date']
    search_fields = ['name', 'serial_number']  # For search

    def get_queryset(self):
        queryset = Asset.objects.filter(owner=self.request.user)
        query = self.request.query_params.get('search')
        if query:
            queryset = queryset.filter(Q(name__icontains=query) | Q(serial_number__icontains=query))
        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class AssetRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AssetSerializer

    def get_queryset(self):
        return Asset.objects.filter(owner=self.request.user)