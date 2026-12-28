from datetime import datetime
import json
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

MESSAGES_FILE = Path(__file__).parent / "messages.json"

PORTFOLIO_DATA = {
    "profile": {
        "name": "Ícaro de Sousa Soares",
        "shortName": "Ícaro Soares",
        "headline": "Advogado • Desenvolvedor • Especialista em Cybersecurity",
        "company": "Grupo SS",
        "tagline": (
            "Intersecção estratégica entre Direito, Engenharia de Software e "
            "Cibersegurança para construir soluções seguras, escaláveis e em "
            "conformidade legal."
        ),
        "photoUrl": "/assets/icaro-profile.jpg",
        "location": "Brasil",
        "pillars": [
            {
                "title": "Advocacia & Compliance",
                "description": (
                    "Bacharel em Direito pela UERN. Atuação orientada à segurança "
                    "jurídica, proteção de dados (LGPD) e governança digital."
                ),
            },
            {
                "title": "Engenharia & Software",
                "description": (
                    "Graduando em Engenharia da Computação na UNINTER e criador do "
                    "software Simas, focado em automação e eficiência operacional."
                ),
            },
            {
                "title": "Cybersecurity & IA",
                "description": (
                    "Formação certificada em cibersegurança por Hackers do Bem, "
                    "Google e Johns Hopkins University, aplicando IA na defesa digital."
                ),
            },
        ],
    },
    "projects": [
        {
            "id": "simas",
            "name": "Simas",
            "subtitle": "Software de Monitoramento e Avaliação de Perícias Médicas",
            "badge": "Produto Principal",
            "description": (
                "Plataforma desenvolvida para monitorar, organizar e avaliar "
                "perícias médicas com rigor técnico, rastreabilidade de dados e "
                "segurança da informação."
            ),
            "highlights": [
                "Monitoramento contínuo de laudos e prazos periciais",
                "Avaliação estruturada de indicadores e conformidade",
                "Arquitetura orientada à segurança e integridade de dados",
            ],
            "tech": ["Python", "Flask", "Angular", "Cybersecurity", "LGPD"],
        },
        {
            "id": "grupo-ss",
            "name": "Grupo SS",
            "subtitle": "Direção Executiva & Soluções Integradas",
            "badge": "Empresa",
            "description": (
                "Empresa fundada e liderada por Ícaro de Sousa Soares, unindo "
                "tecnologia, consultoria jurídica e proteção cibernética para "
                "entregar soluções de alto impacto."
            ),
            "highlights": [
                "Desenvolvimento de sistemas sob medida",
                "Consultoria em segurança da informação e conformidade",
                "Visão multidisciplinar unindo negócio, direito e engenharia",
            ],
            "tech": ["Gestão", "Tecnologia", "Direito Digital", "Segurança"],
        },
    ],
    "education": [
        {
            "institution": "UNINTER Centro Universitário Internacional",
            "degree": "Bacharelado em Engenharia da Computação",
            "period": "jun. de 2025 – jun. de 2027",
            "status": "Em andamento",
            "url": "https://www.linkedin.com/school/269902/",
        },
        {
            "institution": "Universidade do Estado do Rio Grande do Norte (UERN)",
            "degree": "Bacharelado em Direito",
            "period": "jun. de 2021 – jul. de 2025",
            "status": "Concluído",
            "url": "https://www.linkedin.com/school/15093239/",
        },
    ],
    "certificates": [
        {
            "id": "hackers-do-bem",
            "title": "Nivelamento do Programa Hackers do Bem – Formação em Cibersegurança",
            "issuer": "SENAI SP • Softex • RNP • MCTI",
            "date": "15 de fevereiro de 2026",
            "hours": "80 horas",
            "imageUrl": "/assets/cert-hackers-do-bem.jpg",
            "verifyUrl": None,
            "verifyCode": None,
        },
        {
            "id": "google-cyber",
            "title": "Foundations of Cybersecurity",
            "issuer": "Google (Coursera)",
            "date": "3 de fevereiro de 2026",
            "hours": "Programa de cursos integrados",
            "imageUrl": "/assets/cert-google-cyber.jpg",
            "verifyUrl": "https://coursera.org/verify/EWNOZ620WBIC",
            "verifyCode": "EWNOZ620WBIC",
        },
        {
            "id": "johns-hopkins-ai-cyber",
            "title": "Introduction to AI for Cybersecurity",
            "issuer": "Johns Hopkins University (Coursera)",
            "date": "18 de fevereiro de 2026",
            "hours": "Programa de cursos integrados",
            "imageUrl": "/assets/cert-johns-hopkins-ai-cyber.jpg",
            "verifyUrl": "https://coursera.org/verify/PUS4Q6VML9E4",
            "verifyCode": "PUS4Q6VML9E4",
        },
    ],
}


def load_messages():
    if not MESSAGES_FILE.exists():
        return []
    try:
        return json.loads(MESSAGES_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return []


def save_messages(messages):
    MESSAGES_FILE.write_text(
        json.dumps(messages, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "icaro-portfolio-api"})


@app.get("/api/portfolio")
def get_portfolio():
    return jsonify(PORTFOLIO_DATA)


@app.get("/api/projects")
def get_projects():
    return jsonify(PORTFOLIO_DATA["projects"])


@app.get("/api/education")
def get_education():
    return jsonify(PORTFOLIO_DATA["education"])


@app.get("/api/certificates")
def get_certificates():
    return jsonify(PORTFOLIO_DATA["certificates"])


@app.post("/api/contact")
def submit_contact():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("message", "")).strip()

    if not name or not email or not message:
        return jsonify({"error": "Preencha nome, e-mail e mensagem."}), 400

    entry = {
        "name": name,
        "email": email,
        "subject": subject or "Contato via Portfólio",
        "message": message,
        "createdAt": datetime.now().isoformat(timespec="seconds"),
    }

    messages = load_messages()
    messages.append(entry)
    save_messages(messages)

    return jsonify(
        {
            "ok": True,
            "message": "Mensagem recebida com sucesso. Retornaremos em breve.",
        }
    ), 201


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
