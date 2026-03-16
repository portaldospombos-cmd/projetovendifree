import React, { useState } from 'react';

interface AmbassadorLandingProps {
  onClose: () => void;
}

export const AmbassadorLanding: React.FC<AmbassadorLandingProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ 
    name: '', email: '', platform: '', niche: '', followers: '', 
    territory: '', linkedin: '', experience: '', taxId: '', notes: '' 
  });
  const [loading, setLoading] = useState(false);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: '600px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ marginBottom: '2rem' }}>
          <div className="modal-title">Programa de Embaixadores Vendifree</div>
          <p style={{ color: 'rgba(248,250,252,0.5)', fontSize: '0.9rem' }}>
            Junte-se à rede global de parceiros da plataforma líder em classificados premium.
          </p>
        </div>

        {step === 1 ? (
          <div style={{ textAlign: 'left' }}>
            <div className="why-us-section" style={{ padding: '1rem', background: 'rgba(201,168,76,0.05)', borderRadius: '8px', border: '1px solid rgba(201,168,76,0.1)', marginBottom: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--gold)' }}>Rendimentos Progressivos: 25% a 30% de Comissão</strong>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(248,250,252,0.7)', lineHeight: 1.6 }}>
                — Comissões sobre destaques, marketing internacional e consultoria.<br/>
                — Ganho recorrente de 25% sobre subscrições de Planos Premium.<br/>
                — Acesso antecipado a ativos exclusivos ("Off-Market") para compradores VIP.<br/>
                — Ferramentas de tracking de campanhas e marketing global incluídas.
              </div>
            </div>
            <button className="btn-luxury" style={{ width: '100%' }} onClick={() => setStep(2)}>Candidatar-me ao Programa</button>
          </div>
        ) : step === 2 ? (
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Nome Completo</label>
                <input type="text" className="booking-input" placeholder="Seu nome" onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>E-mail Profissional</label>
                <input type="email" className="booking-input" placeholder="seu@email.com" onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Território de Atuação</label>
                <input type="text" className="booking-input" placeholder="Ex: Portugal, Angola, Brasil" onChange={e => setForm({...form, territory: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>LinkedIn / Website</label>
                <input type="text" className="booking-input" placeholder="linkedin.com/in/..." onChange={e => setForm({...form, linkedin: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>NIF / Tax ID</label>
                <input type="text" className="booking-input" placeholder="Número de Identificação Fiscal" onChange={e => setForm({...form, taxId: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Anos de Experiência</label>
                <input type="number" className="booking-input" placeholder="Ex: 5" onChange={e => setForm({...form, experience: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Plataforma Social</label>
                <select className="booking-input" style={{ background: '#0a1f3d' }} onChange={e => setForm({...form, platform: e.target.value})}>
                  <option value="">Selecionar...</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                  <option value="other">Outra / Web</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Seguidores (K)</label>
                <input type="number" className="booking-input" placeholder="Ex: 25" onChange={e => setForm({...form, followers: e.target.value})} />
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Notas Relevantes / Portefólio</label>
              <textarea 
                className="booking-input" 
                style={{ background: '#0a1f3d', minHeight: '80px', paddingTop: '0.75rem' }} 
                placeholder="Diga-nos porque deve ser o próximo embaixador Vendifree..."
                onChange={e => setForm({...form, notes: e.target.value})}
              />
            </div>
            <button 
              className="btn-luxury" 
              style={{ width: '100%', marginTop: '1.5rem' }} 
              onClick={() => setStep(3)}
              disabled={!form.name || !form.email || !form.taxId || !form.territory}
            >
              Submeter Candidatura de Elite
            </button>
          </div>
        ) : step === 3 ? (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--white-pearl)', marginBottom: '1rem' }}>Checkout Stripe 💳</div>
            <p style={{ color: 'rgba(248,250,252,0.5)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Taxa de Processamento Elite: <strong style={{ color: 'var(--gold)' }}>€49.00</strong>
            </p>
            
            <div style={{ background: 'rgba(248,250,252,0.03)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(248,250,252,0.1)', textAlign: 'left' }}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Número do Cartão</label>
                <input type="text" className="booking-input" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" readOnly />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Validade</label>
                  <input type="text" className="booking-input" placeholder="MM/YY" defaultValue="12/28" readOnly />
                </div>
                <div>
                  <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>CVC</label>
                  <input type="password" className="booking-input" placeholder="123" defaultValue="123" readOnly />
                </div>
              </div>
            </div>

            <button 
              className="btn-luxury" 
              style={{ width: '100%', marginTop: '1.5rem', background: '#635bff', borderColor: '#635bff' }} 
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setLoading(false);
                  setStep(4);
                }, 1500);
              }}
              disabled={loading}
            >
              {loading ? '⌛ A processar no Stripe...' : 'Pagar Agora'}
            </button>
            <div style={{ marginTop: '1rem', fontSize: '0.65rem', color: 'rgba(248,250,252,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
               <span style={{ fontSize: '0.8rem' }}>🔒</span> Pagamento seguro via Stripe
            </div>
          </div>
        ) : (
          <div style={{ padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '0.5rem' }}>Candidatura Submetida!</div>
            <p style={{ color: 'rgba(248,250,252,0.6)', fontSize: '0.9rem' }}>
              O seu perfil foi enviado para os nossos agentes estratégicos (Versus e Vénus) para avaliação imediata.
            </p>
            <p style={{ color: 'rgba(248,250,252,0.4)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Receberá uma notificação assim que o Administrador validar o seu selo Elite.
            </p>
            <button className="btn-luxury" style={{ marginTop: '1.5rem' }} onClick={onClose}>Ir para o Painel</button>
          </div>
        )}
      </div>
    </div>
  );
};
