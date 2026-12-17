import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BaillaEvent } from '../../types/siteConfig';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentColor: string;
  selectedEvent?: BaillaEvent | null;
  destinationEmail: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  accentColor,
  selectedEvent,
  destinationEmail,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    selectedEvent ? 'Participar de Evento' : 'Artista / DJ / Coletivo'
  );
  const [message, setMessage] = useState(
    selectedEvent
      ? `Olá! Tenho interesse em participar do evento ${selectedEvent.title} (${selectedEvent.dayMonth}.${selectedEvent.year}).`
      : ''
  );
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ borderColor: `${accentColor}50` }}
        className="w-full max-w-lg rounded-2xl border bg-[#0E0101] p-6 sm:p-8 shadow-2xl relative"
      >
        <button
          onClick={onClose}
          aria-label="Fechar modal"
          className="absolute top-4 right-4 p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2
              size={48}
              style={{ color: accentColor }}
              className="mx-auto"
            />
            <h3 className="font-display-condensed text-3xl uppercase text-white">
              MENSAGEM ENVIADA
            </h3>
            <p className="text-sm text-neutral-300">
              Recebemos seu contato. A equipe BAILLA responderá em breve ({destinationEmail}).
            </p>
          </div>
        ) : (
          <>
            <p
              style={{ color: accentColor }}
              className="font-display-condensed text-sm uppercase tracking-wider"
            >
              04/ CONEXÃO DIRETA
            </p>
            <h3 className="font-display-condensed text-3xl uppercase text-white mt-1 mb-5">
              {selectedEvent
                ? `PARTICIPAR: ${selectedEvent.title}`
                : 'ENVIE SUA MENSAGEM'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Seu nome ou coletivo
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Coletivo Norte / Maria Silva"
                  className="w-full rounded-lg bg-black/70 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    E-mail ou WhatsApp
                  </label>
                  <input
                    required
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="(81) 99999-9999"
                    className="w-full rounded-lg bg-black/70 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Assunto
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg bg-black/70 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]"
                  >
                    <option>Participar de Evento</option>
                    <option>Artista / DJ / Coletivo</option>
                    <option>Marca / Patrocínio</option>
                    <option>Imprensa / Outro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Mensagem
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte sua ideia, proposta ou dúvida..."
                  className="w-full rounded-lg bg-black/70 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: accentColor }}
                className="w-full py-3 rounded-lg font-display-condensed text-xl uppercase tracking-wider text-white hover:brightness-110 transition-all"
              >
                ENVIAR AGORA
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
