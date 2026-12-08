# Ember & Oak

A complete restaurant website for a fictional wood-fired restaurant featuring a public React frontend and a Django backend API with local SQLite storage and Django admin management.

## Setup Instructions

### Backend (Django)
1. Open a terminal and navigate to the `backend` folder.
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run migrations and seed demo data:
   ```bash
   python manage.py makemigrations bistro
   python manage.py migrate
   python manage.py seed_demo
   ```
5. Start the development server:
   ```bash
   python manage.py runserver
   ```
   The backend API runs at `http://localhost:8000/api`.

### Frontend (React + Vite)
1. Open a new terminal and navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend runs at `http://localhost:5173`.

## Management & Administration
- **Admin Panel:** Visit `http://localhost:8000/admin/` to edit site info, opening hours, menu categories, dishes, and reservations.
- **Admin Credentials:** Username `admin`, Password `admin12345` (created during seeding for local demo use).
- **Email Confirmations:** Booking confirmations print directly to the Django server console via the console email backend.
