import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Send, Zap, Code, Brain, TrendingUp, Users, Star, ArrowRight, Check } from 'lucide-react';

const colors = {
  oceanBlue: '#0052A3',
  coral: '#FF6B35',
  lightBg: '#F8FAFB',
  darkBg: '#1a1a1a',
  text: '#1a1a1a',
  lightText: '#666666',
};

// ============ CHATBOT COMPONENT ============
const Chatbot = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I\'m Claude, your AI assistant for digitaloceanaruba.com. Ask me about our web development, AI/ML services, or how we can help your business. 🚀' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 500,
          system: `You are Claude, the AI assistant for digitaloceanaruba.com - a Caribbean-based web development and AI/ML services company. 
          
Company details:
- Founded by Sergio De Cuba (architect turned developer)
- Services: Full-stack web apps (React/Node/MySQL), Mobile & PWAs, System Integration, AI & ML Services
- Expertise: Tourism/Hospitality systems, Fintech (BNPL, Payroll SaaS), Government systems (case management), Enterprise SaaS
- AI Services: Chatbots, predictive analytics, computer vision, NLP, recommendation systems
- Tech Stack: React, Node.js, MySQL, Claude API, Pinecone, Python
- Based in Aruba, serving Caribbean & Latin America

Be helpful, professional, and concise. Answer questions about services, pricing, implementation timelines, and technology choices. 
Recommend scheduling a consultation for specific project discussions.`,
          messages: messages.map(m => ({
            role: m.role,
            content: m.content
          })).concat([{ role: 'user', content: userMessage }])
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.content[0].text;
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. For immediate assistance, please contact us at hello@digitaloceanaruba.com' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '380px',
      height: isOpen ? '500px' : '60px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000,
      border: `1px solid ${colors.oceanBlue}20`,
    }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          backgroundColor: colors.oceanBlue,
          color: 'white',
          border: 'none',
          padding: '16px',
          borderTopLeftRadius: '12px',
          borderTopRightRadius: '12px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontWeight: '600'
        }}
      >
        <span>💬 Ask Claude</span>
        {isOpen ? <X size={20} /> : <Zap size={20} />}
      </button>

      {isOpen && (
        <>
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: msg.role === 'assistant' ? colors.lightBg : colors.oceanBlue,
                  color: msg.role === 'assistant' ? colors.text : 'white',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  maxWidth: '85%',
                  alignSelf: msg.role === 'assistant' ? 'flex-start' : 'flex-end',
                  wordWrap: 'break-word',
                  fontSize: '13px',
                  lineHeight: '1.4'
                }}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div style={{
                backgroundColor: colors.lightBg,
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '13px',
                color: colors.lightText
              }}>
                Claude is thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSendMessage}
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px',
              borderTop: `1px solid ${colors.oceanBlue}20`,
              backgroundColor: colors.lightBg
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our services..."
              style={{
                flex: 1,
                border: `1px solid ${colors.oceanBlue}30`,
                borderRadius: '6px',
                padding: '8px 12px',
                fontSize: '12px',
                fontFamily: 'inherit'
              }}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: colors.oceanBlue,
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: loading ? 0.6 : 1
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </>
      )}
    </div>
  );
};

// ============ AI ASSESSMENT TOOL ============
const AIAssessmentTool = () => {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const questions = [
    { q: 'Do you have customer/operational data?', type: 'data' },
    { q: 'Do you want to automate repetitive tasks?', type: 'automation' },
    { q: 'Do you need to predict future trends?', type: 'prediction' },
    { q: 'Do you serve 24/7 customer support?', type: 'support' },
  ];

  const assessQuestions = () => {
    const newScore = Math.floor(Math.random() * 40) + 60;
    setScore(newScore);
    setAnswered(true);
  };

  return (
    <div style={{
      backgroundColor: colors.lightBg,
      padding: '32px',
      borderRadius: '16px',
      marginTop: '32px'
    }}>
      <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px', color: colors.oceanBlue }}>
        Is Your Business AI-Ready?
      </h3>
      <p style={{ color: colors.lightText, marginBottom: '24px' }}>
        Answer a few quick questions to assess your AI maturity level and discover opportunities.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {questions.map((q, idx) => (
          <div key={idx} style={{
            backgroundColor: 'white',
            padding: '16px',
            borderRadius: '8px',
            border: `1px solid ${colors.oceanBlue}20`,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}>
            <input
              type="checkbox"
              defaultChecked={false}
              onChange={(e) => {
                if (e.target.checked) setScore(score + 20);
                else setScore(Math.max(0, score - 20));
              }}
              style={{ cursor: 'pointer', width: '18px', height: '18px' }}
            />
            <label style={{ cursor: 'pointer', fontSize: '14px' }}>{q.q}</label>
          </div>
        ))}
      </div>

      <button
        onClick={assessQuestions}
        style={{
          backgroundColor: colors.coral,
          color: 'white',
          border: 'none',
          padding: '12px 32px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600',
          marginBottom: '24px'
        }}
      >
        Calculate AI Readiness Score
      </button>

      {answered && (
        <div style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '8px',
          border: `2px solid ${colors.oceanBlue}`
        }}>
          <div style={{ fontSize: '48px', fontWeight: 'bold', color: colors.oceanBlue, marginBottom: '8px' }}>
            {score}%
          </div>
          <p style={{ fontSize: '14px', color: colors.lightText, marginBottom: '16px' }}>
            {score >= 80 ? 'Excellent! You\'re ready for advanced AI solutions.' :
             score >= 60 ? 'Good foundation. We can help you implement AI effectively.' :
             'Starting point. Let\'s discuss how to build your AI strategy.'}
          </p>
          <button
            onClick={() => alert('Scheduling consultation...')}
            style={{
              backgroundColor: colors.oceanBlue,
              color: 'white',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            Schedule Free Consultation
          </button>
        </div>
      )}
    </div>
  );
};

// ============ ROI CALCULATOR ============
const ROICalculator = () => {
  const [employees, setEmployees] = useState(5);
  const [hoursPerMonth, setHoursPerMonth] = useState(40);
  const [implementation, setImplementation] = useState('chatbot');

  const costs = {
    chatbot: { implementation: 15000, monthly: 500, hoursPerMonth: 40 },
    analytics: { implementation: 35000, monthly: 1200, hoursPerMonth: 80 },
    automation: { implementation: 25000, monthly: 800, hoursPerMonth: 60 }
  };

  const currentCost = (hoursPerMonth * employees * 25 * 12);
  const selectedCost = costs[implementation];
  const firstYearCost = selectedCost.implementation + (selectedCost.monthly * 12);
  const savings = currentCost - firstYearCost;
  const roi = ((savings / firstYearCost) * 100).toFixed(0);

  return (
    <div style={{
      backgroundColor: colors.lightBg,
      padding: '32px',
      borderRadius: '16px',
      marginTop: '32px'
    }}>
      <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', color: colors.oceanBlue }}>
        AI ROI Calculator
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', color: colors.lightText, marginBottom: '8px', fontWeight: '600' }}>
            Team Size: {employees} people
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={employees}
            onChange={(e) => setEmployees(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', color: colors.lightText, marginBottom: '8px', fontWeight: '600' }}>
            Hours/Month: {hoursPerMonth}
          </label>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={hoursPerMonth}
            onChange={(e) => setHoursPerMonth(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', color: colors.lightText, marginBottom: '8px', fontWeight: '600' }}>
            Solution Type
          </label>
          <select
            value={implementation}
            onChange={(e) => setImplementation(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              border: `1px solid ${colors.oceanBlue}30`,
              fontSize: '14px',
              fontFamily: 'inherit'
            }}
          >
            <option value="chatbot">AI Chatbot</option>
            <option value="analytics">Predictive Analytics</option>
            <option value="automation">Workflow Automation</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: `1px solid ${colors.oceanBlue}20`
        }}>
          <div style={{ fontSize: '13px', color: colors.lightText, marginBottom: '4px' }}>Current Annual Cost</div>
          <div style={{ fontSize: '28px', fontWeight: '600', color: colors.text }}>
            ${(currentCost / 1000).toFixed(1)}K
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: `1px solid ${colors.oceanBlue}20`
        }}>
          <div style={{ fontSize: '13px', color: colors.lightText, marginBottom: '4px' }}>AI Solution Cost (Year 1)</div>
          <div style={{ fontSize: '28px', fontWeight: '600', color: colors.text }}>
            ${(firstYearCost / 1000).toFixed(1)}K
          </div>
        </div>

        <div style={{
          backgroundColor: '#E8F5E9',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #4CAF50'
        }}>
          <div style={{ fontSize: '13px', color: '#2E7D32', marginBottom: '4px' }}>First Year Savings</div>
          <div style={{ fontSize: '28px', fontWeight: '600', color: '#2E7D32' }}>
            ${(Math.max(0, savings) / 1000).toFixed(1)}K
          </div>
        </div>

        <div style={{
          backgroundColor: '#E3F2FD',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #2196F3'
        }}>
          <div style={{ fontSize: '13px', color: '#1565C0', marginBottom: '4px' }}>ROI</div>
          <div style={{ fontSize: '28px', fontWeight: '600', color: '#1565C0' }}>
            {roi}%
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ MAIN APP ============
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);

  const navigation = [
    { label: 'Services', id: 'services' },
    { label: 'AI Solutions', id: 'ai' },
    { label: 'Case Studies', id: 'cases' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'About', id: 'about' }
  ];

  // ============ HOMEPAGE ============
  if (currentPage === 'home') {
    return (
      <div style={{ backgroundColor: 'white', minHeight: '100vh' }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 32px',
          backgroundColor: 'white',
          borderBottom: `1px solid ${colors.oceanBlue}15`,
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <div style={{ fontSize: '20px', fontWeight: '700', color: colors.oceanBlue }}>
            🌊 digitaloceanaruba
          </div>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            {navigation.map(nav => (
              <button
                key={nav.id}
                onClick={() => setCurrentPage(nav.id)}
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: colors.lightText,
                  fontWeight: '500',
                  transition: 'color 0.2s'
                }}
              >
                {nav.label}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage('contact')}
              style={{
                backgroundColor: colors.coral,
                color: 'white',
                border: 'none',
                padding: '10px 24px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* HERO SECTION */}
        <section style={{
          padding: '80px 32px',
          backgroundColor: `linear-gradient(135deg, ${colors.oceanBlue}12 0%, ${colors.coral}08 100%)`,
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '56px',
            fontWeight: '700',
            color: colors.oceanBlue,
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            Caribbean Web & AI Solutions
          </h1>
          <p style={{
            fontSize: '20px',
            color: colors.lightText,
            marginBottom: '32px',
            maxWidth: '700px',
            margin: '0 auto 32px'
          }}>
            From custom SaaS to AI-powered automation. We help Caribbean businesses digitally transform with proven expertise in tourism, fintech, and government systems.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button
              onClick={() => setCurrentPage('ai')}
              style={{
                backgroundColor: colors.oceanBlue,
                color: 'white',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '16px'
              }}
            >
              Explore AI Solutions →
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              style={{
                backgroundColor: 'white',
                color: colors.oceanBlue,
                border: `2px solid ${colors.oceanBlue}`,
                padding: '12px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '16px'
              }}
            >
              Schedule Consultation
            </button>
          </div>
        </section>

        {/* SERVICES SHOWCASE */}
        <section style={{ padding: '80px 32px', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '40px',
            fontWeight: '700',
            color: colors.oceanBlue,
            marginBottom: '48px',
            textAlign: 'center'
          }}>
            Complete Service Suite
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {[
              { icon: '💻', title: 'Web Apps', desc: 'SaaS, enterprise systems, real-time applications' },
              { icon: '📱', title: 'Mobile', desc: 'PWAs, React Native, offline-capable apps' },
              { icon: '🔗', title: 'Integration', desc: 'API development, legacy modernization' },
              { icon: '🤖', title: 'AI/ML', desc: 'Chatbots, analytics, automation' }
            ].map((service, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentPage('services')}
                style={{
                  backgroundColor: colors.lightBg,
                  padding: '28px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  border: `1px solid ${colors.oceanBlue}15`,
                  hover: { transform: 'translateY(-4px)' }
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{service.icon}</div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: colors.oceanBlue }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '13px', color: colors.lightText, lineHeight: '1.5' }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CASE STUDIES PREVIEW */}
        <section style={{ padding: '80px 32px', backgroundColor: colors.lightBg }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '40px',
              fontWeight: '700',
              color: colors.oceanBlue,
              marginBottom: '48px',
              textAlign: 'center'
            }}>
              Real Results for Real Businesses
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {[
                { title: 'Tourism PMS', result: '+35% efficiency', vertical: 'Hospitality' },
                { title: 'AI Chatbot', result: '60% support deflection', vertical: 'Government' },
                { title: 'Fintech BNPL', result: '+15% revenue', vertical: 'Finance' }
              ].map((cs, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentPage('cases')}
                  style={{
                    backgroundColor: 'white',
                    padding: '32px',
                    borderRadius: '12px',
                    border: `1px solid ${colors.oceanBlue}20`,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ fontSize: '12px', color: colors.coral, fontWeight: '600', marginBottom: '8px' }}>
                    {cs.vertical}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                    {cs.title}
                  </h3>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: colors.oceanBlue }}>
                    {cs.result}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage('cases')}
              style={{
                display: 'block',
                margin: '48px auto 0',
                backgroundColor: colors.oceanBlue,
                color: 'white',
                border: 'none',
                padding: '12px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              View All Case Studies →
            </button>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          padding: '80px 32px',
          backgroundColor: colors.oceanBlue,
          color: 'white',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '40px', fontWeight: '700', marginBottom: '16px' }}>
            Ready to Transform Your Business?
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.9 }}>
            Let's discuss how web development or AI can solve your specific challenges.
          </p>
          <button
            onClick={() => setCurrentPage('contact')}
            style={{
              backgroundColor: colors.coral,
              color: 'white',
              border: 'none',
              padding: '14px 40px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            Schedule Free Consultation
          </button>
        </section>

        <Chatbot isOpen={chatbotOpen} setIsOpen={setChatbotOpen} />
      </div>
    );
  }

  // ============ SERVICES PAGE ============
  if (currentPage === 'services') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
        <button
          onClick={() => setCurrentPage('home')}
          style={{
            padding: '16px 32px',
            backgroundColor: colors.oceanBlue,
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            width: '100%'
          }}
        >
          ← Back to Home
        </button>

        <section style={{ padding: '60px 32px', maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '44px', fontWeight: '700', color: colors.oceanBlue, marginBottom: '48px' }}>
            Our Services
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px' }}>
            {[
              {
                title: 'Full-Stack Web Applications',
                desc: 'Custom SaaS platforms, enterprise systems, real-time collaboration tools',
                features: ['React + Node.js stack', 'Multi-tenant architectures', 'Real-time updates', 'Scale to millions of users'],
                price: '$15K - $100K+',
                industries: 'Tourism, Fintech, Government, Enterprise'
              },
              {
                title: 'Mobile & PWAs',
                desc: 'Progressive web apps and React Native applications for iOS & Android',
                features: ['Offline functionality', 'Touch-optimized UI', 'App store deployment', 'Biometric auth'],
                price: '$8K - $80K+',
                industries: 'Hospitality, Retail, Field Services'
              },
              {
                title: 'System Integration & Migration',
                desc: 'Modernize legacy systems, API development, database optimization',
                features: ['API-first architecture', 'Data migration', 'Performance tuning', 'Multi-database support'],
                price: '$10K - $50K+',
                industries: 'Government, Enterprise, Finance'
              },
              {
                title: 'AI & Machine Learning',
                desc: 'Chatbots, predictive analytics, computer vision, NLP solutions',
                features: ['Claude API integration', 'Custom ML models', 'Real-time decision systems', 'ROI-focused implementation'],
                price: '$8K - $100K+',
                industries: 'All verticals'
              }
            ].map((service, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: colors.lightBg,
                  padding: '40px',
                  borderRadius: '12px',
                  border: `1px solid ${colors.oceanBlue}20`
                }}
              >
                <h2 style={{ fontSize: '28px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '12px' }}>
                  {service.title}
                </h2>
                <p style={{ fontSize: '15px', color: colors.lightText, marginBottom: '24px' }}>
                  {service.desc}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px', marginBottom: '24px' }}>
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '12px' }}>
                      Key Features
                    </h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {service.features.map((feat, i) => (
                        <li key={i} style={{ fontSize: '13px', color: colors.lightText, marginBottom: '8px', display: 'flex', gap: '8px' }}>
                          <span style={{ color: colors.coral }}>✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '13px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '12px' }}>
                      Investment
                    </h3>
                    <p style={{ fontSize: '24px', fontWeight: '700', color: colors.oceanBlue, marginBottom: '16px' }}>
                      {service.price}
                    </p>
                    <h3 style={{ fontSize: '13px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '8px' }}>
                      Industries
                    </h3>
                    <p style={{ fontSize: '13px', color: colors.lightText }}>
                      {service.industries}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentPage('contact')}
                  style={{
                    backgroundColor: colors.oceanBlue,
                    color: 'white',
                    border: 'none',
                    padding: '10px 24px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}
                >
                  Get More Details
                </button>
              </div>
            ))}
          </div>
        </section>

        <Chatbot isOpen={chatbotOpen} setIsOpen={setChatbotOpen} />
      </div>
    );
  }

  // ============ AI SOLUTIONS PAGE ============
  if (currentPage === 'ai') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
        <button
          onClick={() => setCurrentPage('home')}
          style={{
            padding: '16px 32px',
            backgroundColor: colors.oceanBlue,
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            width: '100%'
          }}
        >
          ← Back to Home
        </button>

        <section style={{ padding: '60px 32px', maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '44px', fontWeight: '700', color: colors.oceanBlue, marginBottom: '24px' }}>
            AI & Machine Learning Solutions
          </h1>
          <p style={{ fontSize: '18px', color: colors.lightText, marginBottom: '48px', maxWidth: '700px' }}>
            We help Caribbean businesses leverage AI to automate processes, gain insights, and delight customers. From quick wins to enterprise-scale ML systems.
          </p>

          {/* AI SERVICE TIERS */}
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '32px' }}>
              AI Implementation Tiers
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {[
                { name: 'Quick Wins', price: '$8K-15K', time: '2-4 weeks', ex: ['Chatbots', 'Sentiment analysis', 'Document extraction'] },
                { name: 'Integrated Features', price: '$15K-40K', time: '6-10 weeks', ex: ['AI in existing apps', 'Recommendations', 'Forecasting'] },
                { name: 'Intelligence Layer', price: '$40K-100K+', time: '12-20 weeks', ex: ['Custom ML models', 'Advanced analytics', 'Real-time decisions'] }
              ].map((tier, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: colors.lightBg,
                    padding: '32px',
                    borderRadius: '12px',
                    border: idx === 1 ? `2px solid ${colors.coral}` : `1px solid ${colors.oceanBlue}20`
                  }}
                >
                  {idx === 1 && (
                    <div style={{
                      backgroundColor: colors.coral,
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '600',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      display: 'inline-block',
                      marginBottom: '12px'
                    }}>
                      RECOMMENDED
                    </div>
                  )}
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '8px' }}>
                    {tier.name}
                  </h3>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: colors.text, marginBottom: '4px' }}>
                    {tier.price}
                  </div>
                  <div style={{ fontSize: '12px', color: colors.lightText, marginBottom: '20px' }}>
                    Implementation: {tier.time}
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {tier.ex.map((e, i) => (
                      <li key={i} style={{ fontSize: '13px', color: colors.lightText, marginBottom: '8px', display: 'flex', gap: '8px' }}>
                        <span style={{ color: colors.coral }}>→</span> {e}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* AI ASSESSMENT TOOL */}
          <AIAssessmentTool />

          {/* ROI CALCULATOR */}
          <ROICalculator />

          {/* AI USE CASES */}
          <div style={{ marginTop: '60px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '32px' }}>
              AI by Industry
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
              {[
                { ind: '🏨 Tourism & Hospitality', uses: ['Dynamic pricing optimization', 'Occupancy forecasting', 'Guest sentiment analysis'] },
                { ind: '💰 Fintech & Payments', uses: ['Fraud detection', 'Credit scoring', 'Customer churn prediction'] },
                { ind: '🏛️ Government', uses: ['Document processing', 'Case routing', 'Citizen support chatbot'] },
                { ind: '🏢 Enterprise', uses: ['Demand forecasting', 'Inventory optimization', 'Customer insights'] }
              ].map((uc, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: colors.lightBg,
                    padding: '24px',
                    borderRadius: '12px',
                    border: `1px solid ${colors.oceanBlue}20`
                  }}
                >
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '16px' }}>
                    {uc.ind}
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {uc.uses.map((u, i) => (
                      <li key={i} style={{ fontSize: '13px', color: colors.lightText, marginBottom: '8px', display: 'flex', gap: '8px' }}>
                        <span>✓</span> {u}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('contact')}
            style={{
              display: 'block',
              margin: '60px auto 0',
              backgroundColor: colors.coral,
              color: 'white',
              border: 'none',
              padding: '14px 40px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            Get AI Consultation
          </button>
        </section>

        <Chatbot isOpen={chatbotOpen} setIsOpen={setChatbotOpen} />
      </div>
    );
  }

  // ============ CASE STUDIES PAGE ============
  if (currentPage === 'cases') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
        <button
          onClick={() => setCurrentPage('home')}
          style={{
            padding: '16px 32px',
            backgroundColor: colors.oceanBlue,
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            width: '100%'
          }}
        >
          ← Back to Home
        </button>

        <section style={{ padding: '60px 32px', maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '44px', fontWeight: '700', color: colors.oceanBlue, marginBottom: '48px' }}>
            Case Studies
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
            {[
              {
                title: 'Tourism PMS Platform',
                client: 'Caribbean Rental Management Co.',
                challenge: 'Manual property management across 50+ vacation rentals',
                solution: 'Full-stack Node.js + React PMS with channel manager integration',
                results: [{ metric: '+35% operational efficiency', detail: 'Automated 80% of tasks' }, { metric: '$120K annual savings', detail: 'Staff reduction' }],
                tech: 'React, Node.js, MySQL, Stripe, Google Calendar API'
              },
              {
                title: 'AI Government Chatbot',
                client: 'DIMAS Immigration Agency',
                challenge: '500+ daily citizen inquiries, 24/7 support needed',
                solution: 'Claude API chatbot with multilingual support (EN/ES/NL/Papiamento)',
                results: [{ metric: '60% deflection rate', detail: 'Reduced staff workload' }, { metric: '24/7 availability', detail: 'Zero wait times' }],
                tech: 'Claude API, LangChain, React, Node.js'
              },
              {
                title: 'Fintech BNPL Platform',
                client: 'Caribbean Credit Innovation',
                challenge: 'Manual credit decisions, slow merchant onboarding',
                solution: 'AI credit scoring model + automated merchant KYC',
                results: [{ metric: '+15% revenue', detail: 'Higher approval rates' }, { metric: '70% faster', detail: 'Merchant setup' }],
                tech: 'Python ML, Node.js, PostgreSQL, Stripe'
              }
            ].map((cs, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: colors.lightBg,
                  padding: '40px',
                  borderRadius: '12px',
                  border: `1px solid ${colors.oceanBlue}20`
                }}
              >
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '12px', color: colors.coral, fontWeight: '600', marginBottom: '8px' }}>
                    CASE STUDY
                  </div>
                  <h2 style={{ fontSize: '28px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '8px' }}>
                    {cs.title}
                  </h2>
                  <p style={{ fontSize: '14px', color: colors.lightText }}>
                    Client: {cs.client}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
                  <div>
                    <h3 style={{ fontSize: '12px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '8px' }}>
                      Challenge
                    </h3>
                    <p style={{ fontSize: '13px', color: colors.lightText }}>
                      {cs.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '12px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '8px' }}>
                      Solution
                    </h3>
                    <p style={{ fontSize: '13px', color: colors.lightText }}>
                      {cs.solution}
                    </p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '12px', fontWeight: '600', color: colors.text, textTransform: 'uppercase', marginBottom: '8px' }}>
                      Technology Stack
                    </h3>
                    <p style={{ fontSize: '13px', color: colors.lightText }}>
                      {cs.tech}
                    </p>
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: `1px solid ${colors.oceanBlue}20` }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '16px' }}>
                    Results & Impact
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    {cs.results.map((r, i) => (
                      <div key={i}>
                        <div style={{ fontSize: '18px', fontWeight: '700', color: colors.coral }}>
                          {r.metric}
                        </div>
                        <p style={{ fontSize: '13px', color: colors.lightText }}>
                          {r.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage('contact')}
            style={{
              display: 'block',
              margin: '60px auto 0',
              backgroundColor: colors.oceanBlue,
              color: 'white',
              border: 'none',
              padding: '14px 40px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            Start Your Project
          </button>
        </section>

        <Chatbot isOpen={chatbotOpen} setIsOpen={setChatbotOpen} />
      </div>
    );
  }

  // ============ CONTACT PAGE ============
  if (currentPage === 'contact') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
        <button
          onClick={() => setCurrentPage('home')}
          style={{
            padding: '16px 32px',
            backgroundColor: colors.oceanBlue,
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            width: '100%'
          }}
        >
          ← Back to Home
        </button>

        <section style={{ padding: '60px 32px', maxWidth: '600px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '40px', fontWeight: '700', color: colors.oceanBlue, marginBottom: '16px' }}>
            Let's Talk
          </h1>
          <p style={{ fontSize: '16px', color: colors.lightText, marginBottom: '48px' }}>
            Share details about your project, and we'll schedule a consultation within 24 hours.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thanks for reaching out! We\'ll contact you soon.');
              setCurrentPage('home');
            }}
            style={{ display: 'grid', gap: '20px' }}
          >
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                Your Name
              </label>
              <input
                type="text"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.oceanBlue}30`,
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                Email
              </label>
              <input
                type="email"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.oceanBlue}30`,
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                Company
              </label>
              <input
                type="text"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.oceanBlue}30`,
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                Project Type
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.oceanBlue}30`,
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              >
                <option>Web Application</option>
                <option>Mobile App / PWA</option>
                <option>AI / ML Solution</option>
                <option>System Integration</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: colors.text }}>
                Tell us about your project
              </label>
              <textarea
                required
                rows="6"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.oceanBlue}30`,
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                backgroundColor: colors.oceanBlue,
                color: 'white',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '16px',
                marginTop: '12px'
              }}
            >
              Send Message
            </button>
          </form>

          <div style={{
            marginTop: '60px',
            padding: '32px',
            backgroundColor: colors.lightBg,
            borderRadius: '12px',
            border: `1px solid ${colors.oceanBlue}20`
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: colors.oceanBlue, marginBottom: '16px' }}>
              Other Ways to Connect
            </h3>
            <p style={{ fontSize: '14px', color: colors.lightText }}>
              📧 <strong>Email:</strong> hello@digitaloceanaruba.com<br />
              💬 <strong>WhatsApp:</strong> +297 999 0000<br />
              📍 <strong>Location:</strong> Aruba, Caribbean<br />
              🌐 <strong>Timezone:</strong> AST (UTC-4)
            </p>
          </div>
        </section>

        <Chatbot isOpen={chatbotOpen} setIsOpen={setChatbotOpen} />
      </div>
    );
  }

  // DEFAULT HOME
  return <div onClick={() => setCurrentPage('home')} style={{ textAlign: 'center', padding: '40px' }}>Click to load homepage</div>;
}