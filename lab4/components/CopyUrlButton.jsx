import React, { useState } from 'react';

// В CopyUrlButton.jsx
export const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Ссылка скопирована!');
    } catch (err) {
      console.error('Не удалось скопировать:', err);
    }
  };
  
  const CopyUrlButton = () => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = async () => {
      await copyToClipboard();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
  
    return (
      <button onClick={handleCopy}>
        {copied ? 'Скопировано!' : 'Копировать ссылку'}
      </button>
    );
  };
  
  export default CopyUrlButton;
  
