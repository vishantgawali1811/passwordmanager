# 🔐 SecureVault - Password Manager

A full-stack password manager application with beautiful UI and secure backend.

## 📁 Project Structure

```
password_manager/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # FastAPI backend
│   ├── routes/
│   ├── utils/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
└── README.md
```

## 🚀 Quick Start

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

Frontend will be available at: http://localhost:5173

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows PowerShell
venv\Scripts\Activate.ps1

# Windows CMD
venv\Scripts\activate.bat

# Linux/Mac
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create `.env` file:
```bash
cp .env.example .env
```

6. Generate encryption key (run in Python REPL):
```python
from cryptography.fernet import Fernet
print(Fernet.generate_key().decode())
```

7. Add the key to `.env` file

8. Run the server:
```bash
python main.py
```

Backend will be available at: http://localhost:8000
API Documentation: http://localhost:8000/docs

## ✨ Features

### Frontend
- 🎨 Beautiful gradient UI with smooth animations
- 🔑 Password generator with customizable options
- 📋 Copy to clipboard functionality
- 👁️ Show/hide password toggle
- 🔍 Search and filter passwords
- 💪 Password strength indicator
- 📱 Fully responsive design
- 💾 Local storage support

### Backend
- 🔐 AES encryption for stored passwords
- 🚀 Fast and async API with FastAPI
- 💾 SQLite database (easily switchable to PostgreSQL/MySQL)
- 📚 Auto-generated API documentation
- 🔍 Search functionality
- ✅ Input validation
- 🌐 CORS enabled for frontend integration

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- Lucide React (icons)
- CSS3

### Backend
- Python 3.8+
- FastAPI
- SQLAlchemy
- Cryptography (Fernet)
- SQLite
- Pydantic

## 📝 API Endpoints

- `POST /api/passwords` - Create new password
- `GET /api/passwords` - Get all passwords
- `GET /api/passwords/{id}` - Get specific password
- `PUT /api/passwords/{id}` - Update password
- `DELETE /api/passwords/{id}` - Delete password
- `GET /api/passwords/search/{query}` - Search passwords

## 🔒 Security Features

- Password encryption using Fernet (symmetric encryption)
- Secure key management via environment variables
- Input validation and sanitization
- CORS protection
- Encrypted database storage

## 📦 Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Backend Development
```bash
cd backend
python main.py
```

### Build Frontend for Production
```bash
cd frontend
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or production.

## ⚠️ Security Note

This is a demonstration project. For production use:
- Use a production-grade database (PostgreSQL)
- Implement user authentication
- Use HTTPS
- Store encryption keys in a secure key management service
- Add rate limiting
- Implement logging and monitoring
- Regular security audits

## 🙏 Acknowledgments

Built with modern web technologies for educational purposes.
