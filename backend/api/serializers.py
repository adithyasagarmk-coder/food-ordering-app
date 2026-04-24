from rest_framework import serializers
from .models import Food, Hotel, Order, OrderItem, ProductOption
from django.contrib.auth.models import User


class ProductOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductOption
        fields = ["id", "name", "price_adjustment", "is_available"]


class FoodSerializer(serializers.ModelSerializer):
    image_src = serializers.SerializerMethodField()
    hotels = serializers.SerializerMethodField()
    options = ProductOptionSerializer(many=True, required=False)
    hotel_name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    hotel_address = serializers.CharField(write_only=True, required=False, allow_blank=True)
    hotels_ids = serializers.PrimaryKeyRelatedField(source="hotels", queryset=Hotel.objects.all(), many=True, required=False, write_only=True)
    class Meta:
        model = Food
        fields = [
            "id",
            "name",
            "description",
            "price",
            "image_url",
            "image",
            "image_src",
            "is_available",
            "created_at",
            "hotels",
            "options",
            "hotel_name",
            "hotel_address",
            "hotels_ids",
        ]

    def get_image_src(self, obj: Food):
        request = self.context.get("request")
        if getattr(obj, "image", None) and obj.image:
            url = obj.image.url
        else:
            url = obj.image_url
        if not url:
            return None
        if request is not None:
            return request.build_absolute_uri(url)
        return url

    def get_hotels(self, obj: Food):
        # Return list of hotel dicts with id, name, and address
        hotels_qs = getattr(obj, "hotels", None)
        if hotels_qs is None:
            return []
        return [
            {
                "id": h.id,
                "name": h.name,
                "address": h.address,
            }
            for h in hotels_qs.all()
        ]

    def create(self, validated_data):
        hotel_name = validated_data.pop("hotel_name", "")
        hotel_address = validated_data.pop("hotel_address", "") or "Mandya"
        hotels = validated_data.pop("hotels", []) if "hotels" in validated_data else []
        options_data = validated_data.pop("options", [])
        
        food = super().create(validated_data)
        
        if hotel_name:
            hotel_obj, _ = Hotel.objects.get_or_create(name=hotel_name, defaults={"address": hotel_address})
            food.hotels.add(hotel_obj)
        if hotels:
            food.hotels.add(*hotels)
        
        for option_data in options_data:
            ProductOption.objects.create(food=food, **option_data)
            
        return food

    def update(self, instance, validated_data):
        hotel_name = validated_data.pop("hotel_name", "")
        hotel_address = validated_data.pop("hotel_address", "") or "Mandya"
        hotels = validated_data.pop("hotels", None) if "hotels" in validated_data else None
        options_data = validated_data.pop("options", None)
        
        instance = super().update(instance, validated_data)
        
        if hotel_name:
            hotel_obj, _ = Hotel.objects.get_or_create(name=hotel_name, defaults={"address": hotel_address})
            instance.hotels.add(hotel_obj)
        if hotels is not None:
            instance.hotels.set(hotels)
            
        if options_data is not None:
            # Simple approach: delete all and recreate
            instance.options.all().delete()
            for option_data in options_data:
                ProductOption.objects.create(food=instance, **option_data)
                
        return instance


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "is_staff"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user


class HotelSerializer(serializers.ModelSerializer):
    foods = serializers.PrimaryKeyRelatedField(queryset=Food.objects.all(), many=True, required=False)
    top_food = serializers.SerializerMethodField()
    foods_count = serializers.SerializerMethodField()

    class Meta:
        model = Hotel
        fields = [
            "id",
            "name",
            "address",
            "foods",
            "top_food",
            "foods_count",
            "created_at",
        ]

    def get_top_food(self, obj: Hotel):
        # Choose the latest created Food as top food. Fallback to None
        qs = obj.foods.all().order_by("-created_at")
        top = qs.first()
        if not top:
            return None
        return {
            "id": top.id,
            "name": top.name,
            "price": str(top.price),
            "image_src": FoodSerializer(top, context=self.context).get_image_src(top),
        }

    def get_foods_count(self, obj: Hotel):
        return obj.foods.count()


class OrderItemInputSerializer(serializers.Serializer):
    food = serializers.PrimaryKeyRelatedField(queryset=Food.objects.all())
    quantity = serializers.IntegerField(min_value=1)
    unit_price = serializers.DecimalField(max_digits=8, decimal_places=2)


class OrderCreateSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=200)
    phone = serializers.CharField(max_length=30)
    items = OrderItemInputSerializer(many=True)

    def create(self, validated_data):
        items = validated_data.pop("items", [])
        total = sum([float(it["unit_price"]) * int(it["quantity"]) for it in items])
        order = Order.objects.create(total_amount=total)
        order_items = []
        for it in items:
            order_items.append(OrderItem(
                order=order,
                food=it["food"],
                quantity=it["quantity"],
                unit_price=it["unit_price"],
            ))
        OrderItem.objects.bulk_create(order_items)
        return order


class OrderSummarySerializer(serializers.ModelSerializer):
    items_count = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = ["id", "status", "total_amount", "created_at", "items_count"]

    def get_items_count(self, obj: Order):
        return obj.items.count()
