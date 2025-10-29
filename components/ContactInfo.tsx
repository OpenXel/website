
// ============================================
// FILE: components/ContactInfo.tsx
// ============================================
import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

interface ContactInfoItemProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  link?: string;
}

const ContactInfoItem: React.FC<ContactInfoItemProps> = ({ icon, title, content, link }) => {
  const ContentWrapper = link ? 'a' : 'div';
  const linkProps = link ? { href: link, className: 'hover:text-blue-600 transition-colors' } : {};

  return (
    <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <ContentWrapper {...linkProps}>
          <p className="text-gray-600">{content}</p>
        </ContentWrapper>
      </div>
    </div>
  );
};

export const ContactInfo = () => {
  return (
    <div className="space-y-6">
      <ContactInfoItem
        icon={<Mail className="w-6 h-6" />}
        title="Email Us"
        content="openxel@gmail.com"
        link="mailto:openxel@gmail.com"
      />
      
      {/* <ContactInfoItem
        icon={<Phone className="w-6 h-6" />}
        title="Call Us"
        content="+1 (555) 123-4567"
        link="tel:+15551234567"
      />
      
      <ContactInfoItem
        icon={<MapPin className="w-6 h-6" />}
        title="Visit Us"
        content="Ludhiana, Punjab, India"
      /> */}
    </div>
  );
};
