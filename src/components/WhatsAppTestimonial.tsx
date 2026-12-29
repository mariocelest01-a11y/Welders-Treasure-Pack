import {
  ArrowLeft,
  Camera,
  CheckCheck,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Smile,
  User,
  Video,
} from 'lucide-react';

export type WhatsAppMessage =
  | {
      type: 'text';
      direction: 'in' | 'out';
      text: string;
      time: string;
    }
  | {
      type: 'photo';
      direction: 'in' | 'out';
      src: string;
      alt: string;
      time: string;
    };

export interface WhatsAppConversation {
  id: string;
  contactName: string;
  status: string;
  avatarSrc?: string;
  dateLabel: string;
  messages: WhatsAppMessage[];
}

export function WhatsAppTestimonial({ conversation }: { conversation: WhatsAppConversation }) {
  return (
    <article className="wa-card" aria-label={`WhatsApp testimonial from ${conversation.contactName}`}>
      <header className="wa-header">
        <div className="wa-header-left">
          <ArrowLeft className="h-4 w-4 text-[#aebac1] shrink-0" aria-hidden="true" />
          {conversation.avatarSrc ? (
            <img
              src={conversation.avatarSrc}
              alt={conversation.contactName}
              className="wa-avatar"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="wa-avatar" aria-hidden="true">
              <User className="h-4 w-4" />
            </div>
          )}
          <div className="wa-name-block">
            <div className="wa-name">{conversation.contactName}</div>
            <div className="wa-status">{conversation.status}</div>
          </div>
        </div>
        <div className="wa-header-icons" aria-hidden="true">
          <Video className="h-4 w-4" />
          <Phone className="h-3.5 w-3.5" />
          <MoreVertical className="h-4 w-4" />
        </div>
      </header>

      <div className="wa-chat-body">
        <div className="wa-date-chip">{conversation.dateLabel}</div>

        {conversation.messages.map((msg, idx) => {
          const isOut = msg.direction === 'out';
          if (msg.type === 'photo') {
            return (
              <div
                key={`${conversation.id}-${idx}`}
                className={`wa-bubble wa-bubble-photo ${isOut ? 'wa-bubble-out' : 'wa-bubble-in'}`}
              >
                <div className="wa-photo-wrap">
                  <img
                    src={msg.src}
                    alt={msg.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span className="wa-photo-time">{msg.time}</span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={`${conversation.id}-${idx}`}
              className={`wa-bubble ${isOut ? 'wa-bubble-out' : 'wa-bubble-in'}`}
            >
              <p className="wa-text">
                {msg.text}
                <span className="wa-meta">
                  <span>{msg.time}</span>
                  {isOut && (
                    <span className="wa-ticks" aria-hidden="true">
                      <CheckCheck className="h-3.5 w-3.5" />
                    </span>
                  )}
                </span>
              </p>
            </div>
          );
        })}
      </div>

      <div className="wa-input-bar" aria-hidden="true">
        <div className="wa-input-pill">
          <span className="flex items-center gap-2">
            <Smile className="h-4 w-4" />
            <span>Message</span>
          </span>
          <span className="flex items-center gap-2.5">
            <Paperclip className="h-3.5 w-3.5" />
            <Camera className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="wa-mic-btn">
          <Mic className="h-4 w-4" />
        </div>
      </div>
    </article>
  );
}
