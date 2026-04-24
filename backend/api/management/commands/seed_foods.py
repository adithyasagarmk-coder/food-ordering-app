from django.core.management.base import BaseCommand, CommandParser
from django.contrib.admin.models import LogEntry, ADDITION
from django.contrib.contenttypes.models import ContentType
from django.contrib.auth import get_user_model
from api.models import Food


DEFAULT_ITEMS = [
    {
        "name": "Chicken Biryani",
        "description": "Aromatic basmati rice with spiced chicken",
        "price": 199.00,
        "image_url": "https://images.unsplash.com/photo-1604908553861-64e56819794b?w=800&q=60",
        "is_available": True,
    },
    {
        "name": "Paneer Butter Masala",
        "description": "Cottage cheese in creamy tomato gravy",
        "price": 179.00,
        "image_url": "https://images.unsplash.com/photo-1604908553861-64e56819794b?w=800&q=60",
        "is_available": True,
    },
    {
        "name": "Masala Dosa",
        "description": "Crispy dosa with spiced potato filling",
        "price": 129.00,
        "image_url": "https://images.unsplash.com/photo-1604908553861-64e56819794b?w=800&q=60",
        "is_available": True,
    },
    {
        "name": "Butter Naan",
        "description": "Soft leavened bread with butter",
        "price": 39.00,
        "image_url": "https://images.unsplash.com/photo-1604908553861-64e56819794b?w=800&q=60",
        "is_available": True,
    },
    {
        "name": "Beef Burger",
        "description": "100% quality beef with sliced tomatoes, cucumbers, vegetables and onions.",
        "price": 6.59,
        "image_url": "/images/floating_burger.png",
        "is_available": True,
    },
    {
        "name": "Double Burger",
        "description": "Double beef patty with extra cheese and secret sauce.",
        "price": 7.49,
        "image_url": "/images/floating_burger.png",
        "is_available": True,
    },
    {
        "name": "Gulab Jamun",
        "description": "Milk-solid dumplings soaked in sugar syrup",
        "price": 89.00,
        "image_url": "https://images.unsplash.com/photo-1626131861030-6c6a0d1a79cd?w=800&q=60",
        "is_available": True,
    },
]


class Command(BaseCommand):
    help = "Seed default Food items and optionally backfill admin log entries."

    def add_arguments(self, parser: CommandParser) -> None:
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Delete existing Food items before seeding.",
        )
        parser.add_argument(
            "--backfill-logs",
            action="store_true",
            help="Create admin LogEntry ADDITION for all Food items.",
        )
        parser.add_argument(
            "--user",
            type=str,
            default=None,
            help="Username to attribute LogEntry actions to (required with --backfill-logs).",
        )

    def handle(self, *args, **options):
        reset = options["reset"]
        backfill_logs = options["backfill_logs"]
        username = options["user"]

        if reset:
            count = Food.objects.count()
            Food.objects.all().delete()
            self.stdout.write(self.style.WARNING(f"Deleted {count} existing Food items."))

        created = 0
        for data in DEFAULT_ITEMS:
            obj, was_created = Food.objects.get_or_create(
                name=data["name"],
                defaults=data,
            )
            if was_created:
                created += 1
        self.stdout.write(self.style.SUCCESS(f"Seed complete. Created {created} new items. Total now: {Food.objects.count()}"))

        if backfill_logs:
            if not username:
                self.stderr.write("--user is required when using --backfill-logs")
                return
            User = get_user_model()
            try:
                user = User.objects.get(username=username)
            except User.DoesNotExist:
                self.stderr.write(f"User '{username}' not found.")
                return

            ct_id = ContentType.objects.get_for_model(Food).pk
            added = 0
            for food in Food.objects.all():
                # Avoid duplicate identical log entries by checking existence
                exists = LogEntry.objects.filter(
                    user_id=user.pk,
                    content_type_id=ct_id,
                    object_id=food.pk,
                    action_flag=ADDITION,
                ).exists()
                if not exists:
                    LogEntry.objects.log_action(
                        user_id=user.pk,
                        content_type_id=ct_id,
                        object_id=food.pk,
                        object_repr=str(food),
                        action_flag=ADDITION,
                        change_message="Backfilled seed",
                    )
                    added += 1
            self.stdout.write(self.style.SUCCESS(f"Backfilled {added} admin log entries for user '{username}'."))
