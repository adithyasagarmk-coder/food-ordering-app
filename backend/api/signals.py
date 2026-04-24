from django.db.models.signals import post_migrate
from django.dispatch import receiver
from django.db import connection
from django.core.files.base import File
import os
import re
from pathlib import Path

from .models import Food


@receiver(post_migrate)
def seed_foods(sender, **kwargs):
    if sender.label != 'api':
        return
    # Ensure the table exists before querying
    existing_tables = set(connection.introspection.table_names())
    if 'api_food' not in existing_tables:
        return
    # If there are no items yet, seed some defaults
    if not Food.objects.exists():
        items = [
            {
                "name": "Chicken Biryani",
                "description": "Aromatic basmati rice with spiced chicken",
                "price": 199.00,
                "image_url": "https://images.unsplash.com/photo-1604908553983-c6fbb3b70a93?w=800&q=60",
            },
            {
                "name": "Paneer Butter Masala",
                "description": "Cottage cheese in creamy tomato gravy",
                "price": 179.00,
                "image_url": "https://images.unsplash.com/photo-1626645738196-cb39bb5d4baf?w=800&q=60",
            },
            {
                "name": "Masala Dosa",
                "description": "Crispy dosa with spiced potato filling",
                "price": 129.00,
                "image_url": "https://bing.com/th?id=OSK.9a1c76f03099281cffd389c9183b9eaa",
            },
            {
                "name": "Butter Naan",
                "description": "Soft leavened bread with butter",
                "price": 39.00,
                "image_url": "https://foodess.com/wp-content/uploads/2023/02/Butter-Naan-2.jpg",
            },
            {
                "name": "Gulab Jamun",
                "description": "Milk-solid dumplings soaked in sugar syrup",
                "price": 89.00,
                "image_url": "https://images.unsplash.com/photo-1626131861030-6c6a0d1a79cd?w=800&q=60",
            },
        ]
        for item in items:
            Food.objects.create(**item)

    # Attempt to backfill images from a local folder if available
    local_folder = os.environ.get(
        "FOOD_IMAGES_DIR",
        r"C:\\Users\\adith\\OneDrive\\Desktop\\New folder",
    )
    try:
        base = Path(local_folder)
    except Exception:
        base = None

    if base and base.exists() and base.is_dir():
        # Optionally refresh even if an image already exists
        refresh = os.environ.get("FOOD_IMAGES_REFRESH", "0") in {"1", "true", "True"}
        files = [p for p in base.glob("**/*") if p.is_file()]
        for food in Food.objects.all():
            if getattr(food, "image", None) and food.image and not refresh:
                continue  # keep existing image unless refresh requested

            # Normalize name words
            words = [w for w in re.sub(r"[^a-z0-9]+", " ", food.name.lower()).split() if w]
            all_match = []
            any_match = []
            for p in files:
                fn = p.name.lower()
                if all(w in fn for w in words):
                    all_match.append(p)
                elif any(w in fn for w in words):
                    any_match.append(p)

            pick_from = all_match if all_match else any_match
            if pick_from:
                pick_from.sort(key=lambda x: len(x.name), reverse=True)
                file_path = pick_from[0]
                try:
                    if refresh and getattr(food, "image", None) and food.image:
                        try:
                            food.image.delete(save=False)
                        except Exception:
                            pass
                    with open(file_path, "rb") as f:
                        food.image.save(file_path.name, File(f), save=True)
                except Exception:
                    # ignore failures; leave URL fallback
                    pass
