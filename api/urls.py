from django.urls import path
from . import views

urlpatterns = [
    path('hello/', views.hello),
    path('contact/', views.submit_contact, name='submit_contact'),
]
