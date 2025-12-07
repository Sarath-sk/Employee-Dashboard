from django.urls import path
from .views import *
urlpatterns = [
    path('login/', login_view, name='login'),
    path('signup/', sign_up_view, name='signup'),
    path('profile/', user_profile_view, name='profile'),
]
