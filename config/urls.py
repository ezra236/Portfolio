from django.contrib import admin
from django.urls import path, include
from api.views import root  # Import the view

urlpatterns = [
    path('', root),  # This matches http://127.0.0.1:8000/
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),  # Your other routes
]
