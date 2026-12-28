# Portfólio — Ícaro de Sousa Soares | Grupo SS

Projeto full-stack desenvolvido com **Angular CLI** (frontend) e **Python Flask** (backend).

## Estrutura

- `backend/` — API REST em Python Flask (`GET /api/portfolio`, `POST /api/contact`, etc.)
- `frontend/` — Aplicação Angular com design responsivo, visualização de projetos (**Simas** e **Grupo SS**), formação acadêmica, galeria de certificados com modal e formulário de contato integrado à API.

## Como executar

### 1. Backend (Flask)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

A API iniciará em `http://127.0.0.1:5000`.

### 2. Frontend (Angular)

Em outro terminal:

```powershell
cd frontend
npm start
```

O site abrirá em `http://localhost:4200`.
