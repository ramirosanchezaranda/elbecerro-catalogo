import { useState } from 'react';
import { X, WhatsAppIcon } from '../icons';
import { Button } from './Button';
import { Input } from './Input';

interface WhatsAppChatFormProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber: string;
}

type Step = 'name' | 'phone' | 'email' | 'message';

export function WhatsAppChatForm({ isOpen, onClose, phoneNumber }: WhatsAppChatFormProps) {
  const [currentStep, setCurrentStep] = useState<Step>('name');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'bot' | 'user'; text: string }>>([
    { type: 'bot', text: '¡Hola! 👋 Bienvenido a El Becerro Premium. Me gustaría conocerte mejor para ayudarte. ¿Cuál es tu nombre?' }
  ]);

  if (!isOpen) return null;

  const questions = {
    name: '¿Cuál es tu nombre?',
    phone: '¿Cuál es tu número de teléfono?',
    email: '¿Cuál es tu email?',
    message: '¿En qué podemos ayudarte hoy?',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const currentValue = formData[currentStep];
    if (!currentValue.trim()) return;

    // Agregar respuesta del usuario al chat
    setChatHistory(prev => [...prev, { type: 'user', text: currentValue }]);

    // Determinar siguiente paso
    const steps: Step[] = ['name', 'phone', 'email', 'message'];
    const currentIndex = steps.indexOf(currentStep);
    
    if (currentIndex < steps.length - 1) {
      const nextStep = steps[currentIndex + 1];
      setCurrentStep(nextStep);
      
      // Agregar siguiente pregunta del bot
      setTimeout(() => {
        const nextQuestion = questions[nextStep];
        setChatHistory(prev => [...prev, { type: 'bot', text: nextQuestion }]);
      }, 500);
    } else {
      // Formulario completado, redirigir a WhatsApp
      const message = `¡Hola! Soy ${formData.name}.\n\n📞 Teléfono: ${formData.phone}\n📧 Email: ${formData.email}\n\n💬 Consulta:\n${formData.message}`;
      const cleanPhone = phoneNumber.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      onClose();
      
      // Reset form
      setFormData({ name: '', phone: '', email: '', message: '' });
      setCurrentStep('name');
      setChatHistory([
        { type: 'bot', text: '¡Hola! 👋 Bienvenido a El Becerro Premium. Me gustaría conocerte mejor para ayudarte. ¿Cuál es tu nombre?' }
      ]);
    }
  };

  const handleInputChange = (value: string) => {
    setFormData(prev => ({ ...prev, [currentStep]: value }));
  };

  const getPlaceholder = () => {
    switch (currentStep) {
      case 'name': return 'Tu nombre completo...';
      case 'phone': return '+54 9 11 3291-7480';
      case 'email': return 'tucorreo@ejemplo.com';
      case 'message': return 'Escribe tu consulta aquí...';
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />
      <div className="fixed bottom-24 right-6 z-50 w-full max-w-lg md:max-w-xl mx-4 md:mx-0 animate-scale-in">
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          {/* Header */}
          <div className="bg-[#25D366] p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="w-10 h-10 text-white" />
              <div>
                <h3 className="text-white font-bold text-xl">El Becerro Premium</h3>
                <p className="text-white/90 text-sm">En línea</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-5 space-y-4 max-h-[500px] overflow-y-auto bg-[#0a0a0a]">
            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`max-w-[85%] px-5 py-3 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-[#25D366] text-white rounded-br-sm'
                      : 'bg-neutral-800 text-white rounded-bl-sm'
                  }`}
                >
                  <p className="text-base leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="p-5 bg-neutral-900 border-t border-white/10">
            <div className="flex gap-3">
              <Input
                type={currentStep === 'email' ? 'email' : currentStep === 'phone' ? 'tel' : 'text'}
                value={formData[currentStep]}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder={getPlaceholder()}
                className="flex-1 text-base py-3"
                autoFocus
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="bg-[#25D366] hover:bg-[#20BA5A] px-5"
                aria-label="Enviar"
              >
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
