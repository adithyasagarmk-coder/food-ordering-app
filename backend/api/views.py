from rest_framework import viewsets
from rest_framework.authentication import SessionAuthentication, BasicAuthentication
from rest_framework.permissions import BasePermission, SAFE_METHODS
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Food, Hotel
from .serializers import (
    FoodSerializer,
    RegisterSerializer,
    UserSerializer,
    HotelSerializer,
    OrderCreateSerializer,
    OrderSummarySerializer,
)
from django.contrib.admin.models import LogEntry, ADDITION, CHANGE, DELETION
from django.contrib.contenttypes.models import ContentType
from rest_framework_simplejwt.authentication import JWTAuthentication


class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class FoodViewSet(viewsets.ModelViewSet):
    queryset = Food.objects.all().order_by("-created_at")
    serializer_class = FoodSerializer
    authentication_classes = [JWTAuthentication, SessionAuthentication, BasicAuthentication]
    permission_classes = [IsAdminOrReadOnly]

    def _log_action(self, request, obj, action_flag, change_message):
        if not request.user or not request.user.is_authenticated:
            return
        LogEntry.objects.log_action(
            user_id=request.user.pk,
            content_type_id=ContentType.objects.get_for_model(Food).pk,
            object_id=obj.pk,
            object_repr=str(obj),
            action_flag=action_flag,
            change_message=change_message,
        )

    def perform_create(self, serializer):
        obj = serializer.save()
        self._log_action(self.request, obj, ADDITION, "Created via API")

    def perform_update(self, serializer):
        obj = serializer.save()
        self._log_action(self.request, obj, CHANGE, "Updated via API")

    def perform_destroy(self, instance):
        obj_repr = str(instance)
        pk = instance.pk
        instance.delete()
        if self.request.user and self.request.user.is_authenticated:
            LogEntry.objects.log_action(
                user_id=self.request.user.pk,
                content_type_id=ContentType.objects.get_for_model(Food).pk,
                object_id=pk,
                object_repr=obj_repr,
                action_flag=DELETION,
                change_message="Deleted via API",
            )


class HotelViewSet(viewsets.ModelViewSet):
    queryset = Hotel.objects.all().order_by("-created_at")
    serializer_class = HotelSerializer
    authentication_classes = [JWTAuthentication, SessionAuthentication, BasicAuthentication]
    permission_classes = [IsAdminOrReadOnly]


class RegisterView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data, status=201)


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class OrderCreateView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        return Response(OrderSummarySerializer(order).data, status=201)
