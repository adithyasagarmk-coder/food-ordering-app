from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FoodViewSet, RegisterView, MeView, HotelViewSet, OrderCreateView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

router = DefaultRouter()
router.register(r"foods", FoodViewSet, basename="food")
router.register(r"hotels", HotelViewSet, basename="hotel")

urlpatterns = [
    path("", include(router.urls)),
    path("register/", RegisterView.as_view(), name="register"),
    path("me/", MeView.as_view(), name="me"),
    path("orders/", OrderCreateView.as_view(), name="orders_create"),
    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]
