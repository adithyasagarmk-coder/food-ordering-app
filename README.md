# Food Ordering App

Full-stack template with Django backend and React (Vite) frontend.

## Prerequisites
- Python 3.10+
- Node.js 18+

## Backend (Django)

```powershell
# From repo root
python -m venv .venv
. .venv/Scripts/Activate.ps1
pip install -r requirements.txt

# Migrations and run
python backend/manage.py makemigrations
python backend/manage.py migrate
python backend/manage.py runserver 0.0.0.0:8000
```

API available at `http://127.0.0.1:8000/api/foods/`.

## Frontend (React + Vite)

```powershell
# From repo root
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173` in the browser.

## Notes
- CORS is enabled for `localhost:5173`.
- Files use `.js` extension (no `.jsx`).
- Adjust `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` in `backend/food_ordering_backend/settings.py` for production.
