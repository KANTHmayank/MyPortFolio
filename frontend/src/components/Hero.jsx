import React, { useRef, useState } from 'react';
import { 
  Bot, FileText, ArrowRight, Zap, Database, Activity, 
  ShieldCheck, Sparkles, ExternalLink, Play, Pause, Trophy 
} from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Hero({ onOpenChat }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-badge-container">
        <span className="badge badge-hero">
          <span className="badge-light-text">Ready for new roles • Backend & GenAI</span>
          <span className="badge-dark-text">[ready for new roles // backend & genai]</span>
        </span>
      </div>

      <h1 className="hero-title">
        Engineering Scalable Microservices & <span className="gradient-text">Autonomous AI Agents</span>
      </h1>

      <p className="hero-subtitle">
        I am <strong>Mayank Kanth</strong>, a Backend &amp; Generative AI Engineer with 1+ year of production experience 
        optimizing <strong>distributed microservices &amp; SQL systems</strong>, and building full-stack platforms—from <strong>Awaaz ChemAI</strong> (voice-first Hinglish GST billing) and <strong>KahinPAY</strong> (Java 17, Spring Boot &amp; Redis) to <strong>LangGraph, FastAPI &amp; RAG</strong> AI agents.
      </p>

      {/* Clean, Non-Redundant Hero Actions */}
      <div className="hero-actions">
        <button 
          id="btn-hero-chat"
          onClick={() => onOpenChat()} 
          className="btn btn-primary"
        >
          <Bot size={18} />
          <span>Ask My AI Copilot</span>
          <ArrowRight size={16} />
        </button>

        <a 
          href="/Mayank_Resume_SDE.pdf" 
          download="Mayank_Kanth_Backend_Resume.pdf" 
          className="btn btn-secondary"
          id="btn-hero-resume-sde"
          title="Download Mayank's Backend / SDE Resume PDF"
        >
          <FileText size={18} />
          <span>Backend Resume</span>
        </a>

        <a 
          href="/Mayank_Resume_AI.pdf" 
          download="Mayank_Kanth_AI_Resume.pdf" 
          className="btn btn-secondary"
          id="btn-hero-resume"
          title="Download Mayank's AI / GenAI Resume PDF"
        >
          <FileText size={18} />
          <span>AI Resume</span>
        </a>
      </div>

      {/* Flagship Project Showcase: Awaaz ChemAI Video Walkthrough */}
      <div className="petpuja-showcase-wrapper" id="awaaz-chemai-showcase">
        <div className="petpuja-showcase-card hackathon-showcase-card glass-panel">
          {/* Mac-Style Window Header */}
          <div className="video-window-bar">
            <div className="window-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="window-title-box">
              <span className="window-title-badge hackathon-window-badge">HACKATHON BUILD</span>
              <span className="window-title-text">Awaaz ChemAI Walkthrough • Hinglish GST Billing &amp; Dispatch Stickers</span>
            </div>
            <div className="window-status-pill">
              <span className="status-live-dot"></span>
              <span>Voice Walkthrough</span>
            </div>
          </div>

          {/* Catchy Hackathon Spotlight Ribbon */}
          <div className="hackathon-spotlight-bar">
            <div className="hackathon-spotlight-left">
              <span className="hackathon-trophy-badge" aria-hidden="true">
                <Trophy size={14} />
              </span>
              <span className="hackathon-spotlight-text">
                Built for the <strong>Scaler &times; Wispr Flow &ldquo;Build for Bharat&rdquo; Hackathon</strong>
              </span>
            </div>
            <span className="hackathon-theme-pill">Theme: Livelihoods &amp; Small Business</span>
          </div>

          {/* Video Player Display */}
          <div className="video-screen-container">
            <video 
              className="petpuja-video-player"
              src="/awaaz_chemai_demo.mp4#t=0.1"
              playsInline
              preload="metadata"
              controls
            />
          </div>

          {/* Video Metadata & Project Highlights */}
          <div className="petpuja-showcase-details">
            <div className="petpuja-details-left">
              <div className="petpuja-details-header">
                <span className="project-badge">Hackathon Build • Voice-First GenAI</span>
                <h3 className="petpuja-project-heading">Awaaz ChemAI – Hinglish GST Billing &amp; Dispatch Stickers</h3>
              </div>
              <p className="petpuja-project-summary">
                Voice-first Hinglish B2B chemical billing assistant turning spoken or typed orders into <strong>GST-compliant A4 Tax Invoice PDFs</strong> and <strong>2-column Code 128 barcode dispatch stickers</strong>. Features <strong>Dual-Mode NLP</strong> (Gemini Multimodal + Zero-Key Local RapidFuzz fallback), deterministic <strong>Decimal CGST/SGST &amp; IGST</strong> math, Indian Hindi neural TTS (<code>edge-tts</code>), and SQLite invoice history.
              </p>
              <div className="petpuja-tech-chips">
                <span className="badge-tech">FastAPI</span>
                <span className="badge-tech">Gemini Multimodal</span>
                <span className="badge-tech">RapidFuzz Hinglish NLP</span>
                <span className="badge-tech">edge-tts (hi-IN)</span>
                <span className="badge-tech">ReportLab PDF &amp; Barcodes</span>
                <span className="badge-tech">SQLite</span>
                <span className="badge-tech">Docker</span>
              </div>
            </div>

            <div className="petpuja-details-right">
              <button 
                onClick={() => onOpenChat("Explain the architecture of Awaaz ChemAI: how does the Dual-Mode Gemini + Zero-Key Local Hinglish NLP work, and how are deterministic GST invoices and barcode dispatch stickers generated?")}
                className="btn btn-primary btn-sm"
                title="Ask AI Copilot about Awaaz ChemAI architecture"
              >
                <Sparkles size={14} />
                <span>Ask AI About Awaaz ChemAI</span>
              </button>

              <a 
                href="https://awaaz-chemai.vercel.app/" 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>Live App</span>
                <ExternalLink size={14} />
              </a>

              <a 
                href="https://github.com/KANTHmayank/awaaz-chemai" 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GithubIcon size={14} />
                <span>GitHub Code</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Flagship Project Showcase: PetPuja Video Presentation */}
      <div className="petpuja-showcase-wrapper">
        <div className="petpuja-showcase-card glass-panel">
          {/* Mac-Style Window Header */}
          <div className="video-window-bar">
            <div className="window-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="window-title-box">
              <span className="window-title-badge">FLAGSHIP AGENT</span>
              <span className="window-title-text">PetPuja Live Demo • Autonomous LangGraph Food Agent</span>
            </div>
            <div className="window-status-pill">
              <span className="status-live-dot"></span>
              <span>Interactive Demo</span>
            </div>
          </div>

          {/* Video Player Display */}
          <div className="video-screen-container">
            <video 
              ref={videoRef}
              className="petpuja-video-player"
              src="/petpuja_demo.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          </div>

          {/* Video Metadata & Project Highlights */}
          <div className="petpuja-showcase-details">
            <div className="petpuja-details-left">
              <div className="petpuja-details-header">
                <span className="project-badge">Autonomous Agent • Flagship</span>
                <h3 className="petpuja-project-heading">PetPuja – AI Dining & Ordering Agent</h3>
              </div>
              <p className="petpuja-project-summary">
                Autonomous agent architecture separating probabilistic LLM reasoning from deterministic backend execution. Features <strong>Human-in-the-Loop (HITL)</strong> interrupt() validation before order dispatch, <strong>MemorySaver</strong> state serialization, and self-healing multi-model fallback cascades on Groq.
              </p>
              <div className="petpuja-tech-chips">
                <span className="badge-tech">LangGraph</span>
                <span className="badge-tech">FastAPI</span>
                <span className="badge-tech">Groq (GPT-OSS-20B)</span>
                <span className="badge-tech">MemorySaver</span>
                <span className="badge-tech">HITL interrupt()</span>
                <span className="badge-tech">Python</span>
              </div>
            </div>

            <div className="petpuja-details-right">
              <button 
                onClick={() => onOpenChat("Explain the architecture of PetPuja, how LangGraph HITL interrupt() works, and the multi-model fallback cascade.")}
                className="btn btn-primary btn-sm"
                title="Ask AI Copilot about PetPuja architecture"
              >
                <Sparkles size={14} />
                <span>Ask AI About PetPuja</span>
              </button>

              <a 
                href="https://pet-puja-three.vercel.app" 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>Live App</span>
                <ExternalLink size={14} />
              </a>

              <a 
                href="https://github.com/KANTHmayank/PetPuja/" 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GithubIcon size={14} />
                <span>GitHub Code</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

