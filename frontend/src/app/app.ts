import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

export interface Pillar {
  title: string;
  description: string;
}

export interface Profile {
  name: string;
  shortName: string;
  headline: string;
  company: string;
  tagline: string;
  photoUrl: string;
  location: string;
  pillars: Pillar[];
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  status: string;
  url: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  hours: string;
  imageUrl: string;
  verifyUrl: string | null;
  verifyCode: string | null;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  education: EducationItem[];
  certificates: Certificate[];
}

const FALLBACK_DATA: PortfolioData = {
  profile: {
    name: 'Ícaro de Sousa Soares',
    shortName: 'Ícaro Soares',
    headline: 'Advogado • Desenvolvedor • Especialista em Cybersecurity',
    company: 'Grupo SS',
    tagline:
      'Intersecção estratégica entre Direito, Engenharia de Software e Cibersegurança para construir soluções seguras, escaláveis e em conformidade legal.',
    photoUrl: '/assets/icaro-profile.jpg',
    location: 'Brasil',
    pillars: [
      {
        title: 'Advocacia & Compliance',
        description:
          'Bacharel em Direito pela UERN. Atuação orientada à segurança jurídica, proteção de dados (LGPD) e governança digital.',
      },
      {
        title: 'Engenharia & Software',
        description:
          'Graduando em Engenharia da Computação na UNINTER e criador do software Simas, focado em automação e eficiência operacional.',
      },
      {
        title: 'Cybersecurity & IA',
        description:
          'Formação certificada em cibersegurança por Hackers do Bem, Google e Johns Hopkins University, aplicando IA na defesa digital.',
      },
    ],
  },
  projects: [
    {
      id: 'simas',
      name: 'Simas',
      subtitle: 'Software de Monitoramento e Avaliação de Perícias Médicas',
      badge: 'Produto Principal',
      description:
        'Plataforma desenvolvida para monitorar, organizar e avaliar perícias médicas com rigor técnico, rastreabilidade de dados e segurança da informação.',
      highlights: [
        'Monitoramento contínuo de laudos e prazos periciais',
        'Avaliação estruturada de indicadores e conformidade',
        'Arquitetura orientada à segurança e integridade de dados',
      ],
      tech: ['Python', 'Flask', 'Angular', 'Cybersecurity', 'LGPD'],
    },
    {
      id: 'grupo-ss',
      name: 'Grupo SS',
      subtitle: 'Direção Executiva & Soluções Integradas',
      badge: 'Empresa',
      description:
        'Empresa fundada e liderada por Ícaro de Sousa Soares, unindo tecnologia, consultoria jurídica e proteção cibernética para entregar soluções de alto impacto.',
      highlights: [
        'Desenvolvimento de sistemas sob medida',
        'Consultoria em segurança da informação e conformidade',
        'Visão multidisciplinar unindo negócio, direito e engenharia',
      ],
      tech: ['Gestão', 'Tecnologia', 'Direito Digital', 'Segurança'],
    },
  ],
  education: [
    {
      institution: 'UNINTER Centro Universitário Internacional',
      degree: 'Bacharelado em Engenharia da Computação',
      period: 'jun. de 2025 – jun. de 2027',
      status: 'Em andamento',
      url: 'https://www.linkedin.com/school/269902/',
    },
    {
      institution: 'Universidade do Estado do Rio Grande do Norte (UERN)',
      degree: 'Bacharelado em Direito',
      period: 'jun. de 2021 – jul. de 2025',
      status: 'Concluído',
      url: 'https://www.linkedin.com/school/15093239/',
    },
  ],
  certificates: [
    {
      id: 'hackers-do-bem',
      title: 'Nivelamento do Programa Hackers do Bem – Formação em Cibersegurança',
      issuer: 'SENAI SP • Softex • RNP • MCTI',
      date: '15 de fevereiro de 2026',
      hours: '80 horas',
      imageUrl: '/assets/cert-hackers-do-bem.jpg',
      verifyUrl: null,
      verifyCode: null,
    },
    {
      id: 'google-cyber',
      title: 'Foundations of Cybersecurity',
      issuer: 'Google (Coursera)',
      date: '3 de fevereiro de 2026',
      hours: 'Programa de cursos integrados',
      imageUrl: '/assets/cert-google-cyber.jpg',
      verifyUrl: 'https://coursera.org/verify/EWNOZ620WBIC',
      verifyCode: 'EWNOZ620WBIC',
    },
    {
      id: 'johns-hopkins-ai-cyber',
      title: 'Introduction to AI for Cybersecurity',
      issuer: 'Johns Hopkins University (Coursera)',
      date: '18 de fevereiro de 2026',
      hours: 'Programa de cursos integrados',
      imageUrl: '/assets/cert-johns-hopkins-ai-cyber.jpg',
      verifyUrl: 'https://coursera.org/verify/PUS4Q6VML9E4',
      verifyCode: 'PUS4Q6VML9E4',
    },
  ],
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiBase = 'http://127.0.0.1:5000/api';

  readonly portfolio = signal<PortfolioData>(FALLBACK_DATA);
  readonly apiConnected = signal(false);
  readonly selectedCertificate = signal<Certificate | null>(null);

  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  readonly submitting = signal(false);
  readonly submitStatus = signal<'idle' | 'success' | 'error'>('idle');
  readonly submitMessage = signal('');
  readonly currentYear = new Date().getFullYear();

  ngOnInit(): void {
    this.http.get<PortfolioData>(`${this.apiBase}/portfolio`).subscribe({
      next: (data) => {
        this.portfolio.set(data);
        this.apiConnected.set(true);
      },
      error: () => {
        this.apiConnected.set(false);
      },
    });
  }

  openCertificate(cert: Certificate): void {
    this.selectedCertificate.set(cert);
  }

  closeCertificate(): void {
    this.selectedCertificate.set(null);
  }

  submitContact(): void {
    if (!this.contactForm.name.trim() || !this.contactForm.email.trim() || !this.contactForm.message.trim()) {
      this.submitStatus.set('error');
      this.submitMessage.set('Preencha nome, e-mail e mensagem antes de enviar.');
      return;
    }

    this.submitting.set(true);
    this.submitStatus.set('idle');
    this.submitMessage.set('');

    this.http
      .post<{ ok: boolean; message: string }>(`${this.apiBase}/contact`, this.contactForm)
      .subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.submitStatus.set('success');
          this.submitMessage.set(res.message || 'Mensagem enviada com sucesso!');
          this.contactForm = { name: '', email: '', subject: '', message: '' };
        },
        error: (err) => {
          this.submitting.set(false);
          this.submitStatus.set('error');
          this.submitMessage.set(
            err?.error?.error || 'Não foi possível conectar ao servidor Flask (porta 5000).'
          );
        },
      });
  }
}
