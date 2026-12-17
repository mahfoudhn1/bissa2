# Bissa

[![Backend tests](https://github.com/mahfoudhn1/bissa2/actions/workflows/backend-tests.yml/badge.svg?branch=main)](https://github.com/mahfoudhn1/bissa2/actions/workflows/backend-tests.yml)

Plateforme Bissa (économie circulaire) — Next.js en frontend, Django REST + PostgreSQL en backend.

## Structure

```
frontend/            # Application Next.js (App Router, Tailwind, Redux Toolkit)
  app/
    lib/api.ts       # Client API typé vers Django
    login/           # Connexion (API)
    register/        # Inscription (API)
    dashboard/       # Tableau de bord, collectes, impact, paramètres
  redux/             # Auth (token + utilisateur), persistée en localStorage
backend/             # API Django REST
  config/            # Settings, URLs
  api/               # Modèles, serializers, vues, seed de démo
  .env               # Configuration locale (PostgreSQL, CORS)
```

## Prérequis

- Node.js 20+
- Python 3.10+
- PostgreSQL 14+

## Backend (Django + PostgreSQL)

```bash
cd backend

python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Configuration : copier .env.example vers .env puis ajuster
# POSTGRES_USER / POSTGRES_PASSWORD / POSTGRES_DB

createdb bissa_db        # si la base n'existe pas encore
python manage.py migrate
python manage.py seed_demo   # comptes et données de démonstration
python manage.py runserver
```

L'API écoute sur `http://localhost:8000`. L'admin Django est disponible sur
`http://localhost:8000/admin/` après `python manage.py createsuperuser`.

Les tests de l'API (authentification et tableau de bord) se lancent avec :

```bash
python manage.py test api
```

### Comptes de démonstration

| Email | Mot de passe |
| --- | --- |
| mohammed@bissa.co | Bissa2026! |
| youssef@bissa-eco.com | EcoBissa123 |
| meriem@greenlogistics.com | GreenFlow22 |

### Endpoints

| Méthode | URL | Description |
| --- | --- | --- |
| POST | `/api/auth/register/` | Créer un compte, retourne `token` + `user` |
| POST | `/api/auth/login/` | Connexion, retourne `token` + `user` |
| POST | `/api/auth/logout/` | Supprime le token (authentifié) |
| GET | `/api/me/` | Profil courant (authentifié) |
| GET | `/api/dashboard/` | Indicateurs + collectes récentes (authentifié) |
| GET/POST | `/api/collections/` | Liste paginée / création d'une collecte (authentifié) |
| GET | `/api/collections/stats/` | Totaux de masse et compteurs par statut (authentifié) |
| GET | `/api/health/` | Vérification de disponibilité |

L'authentification utilise les tokens DRF : header `Authorization: Token <token>`.

`GET /api/collections/` est paginé (`page`, `page_size` jusqu'à 100, 10 par
defaut) et renvoie `count`, `next`, `previous`, `results`. Filtres disponibles :
`status` (`valorise`, `transit`, `expertise`), `material`, `collected_from`,
`collected_to`, `min_weight`, `max_weight`, la recherche plein texte `search`
(référence ou matière) et le tri `ordering` (`collected_on`, `weight_kg`,
`created_at`, `reference`). Exemple :

```bash
curl "http://localhost:8000/api/collections/?status=transit&search=pet&page=1" \
  -H "Authorization: Token <token>"
```

## Frontend (Next.js)

```bash
cd frontend
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:8000/api
npm run dev
```

Ouvrir `http://localhost:3000`. L'inscription, la connexion et le tableau de bord
utilisent désormais l'API Django : les points, tonnages, émissions évitées,
collectes et objectifs de circularité proviennent de PostgreSQL.

CORS est configuré côté Django pour `http://localhost:3000` et `http://127.0.0.1:3000`.
