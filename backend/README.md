# SecureVault Backend API

FastAPI backend for the SecureVault Password Manager application.

## Features

- 🔐 **Encrypted Storage** - All passwords encrypted using Fernet symmetric encryption
- 🚀 **FastAPI** - High-performance async Python framework
- 💾 **SQLite Database** - Lightweight database (easily switchable to PostgreSQL/MySQL)
- 🔍 **Search API** - Search passwords by website or username
- 📝 **CRUD Operations** - Full Create, Read, Update, Delete functionality
- 🌐 **CORS Enabled** - Ready for frontend integration
- 📚 **Auto Documentation** - Interactive API docs at `/docs`

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Generate encryption key (run in Python):
```python
from cryptography.fernet import Fernet
print(Fernet.generate_key().decode())
```

6. Add the generated key to `.env`:
```
ENCRYPTION_KEY=your-generated-key-here
```

## Running the Server

```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Interactive Docs: http://localhost:8000/docs
- Alternative Docs: http://localhost:8000/redoc

## API Endpoints

### Passwords

- `POST /api/passwords` - Create a new password
- `GET /api/passwords` - Get all passwords (list view, no decrypted passwords)
- `GET /api/passwords/{id}` - Get a specific password (with decrypted password)
- `PUT /api/passwords/{id}` - Update a password
- `DELETE /api/passwords/{id}` - Delete a password
- `GET /api/passwords/search/{query}` - Search passwords

### Health Check

- `GET /` - API info
- `GET /health` - Health check

## Security Features

- Password encryption using Fernet (symmetric encryption)
- Environment-based configuration
- Encrypted storage in database
- CORS protection
- Input validation with Pydantic

## Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── database.py          # Database configuration
├── models.py            # SQLAlchemy models
├── schemas.py           # Pydantic schemas
├── requirements.txt     # Python dependencies
├── .env.example         # Environment variables template
├── routes/
│   ├── __init__.py
│   └── passwords.py     # Password routes
└── utils/
    ├── __init__.py
    └── encryption.py    # Encryption utilities
```

## Database

The application uses SQLite by default. To switch to PostgreSQL or MySQL:

1. Install the appropriate driver:
```bash
# PostgreSQL
pip install psycopg2-binary

# MySQL
pip install pymysql
```

2. Update `DATABASE_URL` in `.env`:
```
# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost/dbname

# MySQL
DATABASE_URL=mysql+pymysql://user:password@localhost/dbname
```

## Development

To run with auto-reload:
```bash
uvicorn main:app --reload
```

## Production Deployment

1. Set secure `ENCRYPTION_KEY` in environment
2. Use production-grade database (PostgreSQL/MySQL)
3. Enable HTTPS
4. Configure proper CORS origins
5. Use production ASGI server (gunicorn + uvicorn)

```bash
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## License

MIT
