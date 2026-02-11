import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const phoneNumber = '8801841607099'; // Replace with your phone number (International format)
  const message = 'Hello, I have a question about your services.'; // Replace with your message
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    window.location.href = whatsappUrl; // Redirect to WhatsApp URL directly
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '3px',
      left: '20px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: '#25D366',
          color: 'white',
          padding: '5px',
          borderRadius: '50%',
          fontSize: '10px',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
          transition: 'transform 0.3s ease',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'Arial, sans-serif',
          width: '60px',
          height: '60px',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <FaWhatsapp size={30} />
      </button>
    </div>
  );
}
