import React from 'react';
import { Cpu, Server, Database, Cloud, Terminal, Code2 } from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Generative AI & LLM Systems",
      icon: <Cpu size={20} className="cat-icon icon-purple" />,
      skills: ["LangGraph", "LangChain", "Gemini Multimodal", "Groq Cloud", "OpenAI GPT", "HuggingFace", "RAG Pipelines", "Human-in-the-Loop (HITL)", "Prompt Engineering", "Few-Shot Routing"]
    },
    {
      title: "Backend & Microservices",
      icon: <Server size={20} className="cat-icon icon-indigo" />,
      skills: ["Java", "Spring Boot", "FastAPI", "Spring MVC", "RESTful APIs", "SSE Streaming", "Microservices Architecture", "Async Processing"]
    },
    {
      title: "Databases & Vector Stores",
      icon: <Database size={20} className="cat-icon icon-cyan" />,
      skills: ["MySQL", "PostgreSQL", "Redis", "SQLite", "SQL Indexing & Tuning", "Vector Databases", "AstraDB", "Qdrant", "ChromaDB"]
    },
    {
      title: "Cloud, DevOps & Messaging",
      icon: <Cloud size={20} className="cat-icon icon-emerald" />,
      skills: ["AWS (EC2, S3, ELB)", "Kafka", "Redis", "Git", "GitHub", "CI/CD", "Docker"]
    },
    {
      title: "AI Assistants & Developer Tooling",
      icon: <Terminal size={20} className="cat-icon icon-amber" />,
      skills: ["Claude Code", "AntiGravity", "Postman", "Splunk", "Distributed Tracing", "API Payload Validation", "Git / GitHub", "Swagger / OpenAPI"]
    },
    {
      title: "Core Engineering & Security",
      icon: <Code2 size={20} className="cat-icon icon-rose" />,
      skills: ["OOP", "DSA (150+ LeetCode)", "System Design (HLD)", "ECDSA (secp256r1)", "RSA-2048", "AES-256-GCM", "Fault-Tolerant Patterns"]
    }
  ];

  return (
    <section id="skills" className="section-container">
      <div className="section-header">
        <span className="badge badge-tech">Core Competencies</span>
        <h2 className="section-title">Technical Skills & Tooling</h2>
        <p className="section-subtitle">
          Engineered across production backend architectures and cutting-edge generative AI orchestration frameworks.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-cat-card glass-panel">
            <div className="skill-cat-header">
              {cat.icon}
              <h3 className="skill-cat-title">{cat.title}</h3>
            </div>
            <div className="skill-pills">
              {cat.skills.map((s, i) => (
                <span key={i} className="badge-tech skill-pill">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
