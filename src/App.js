import React, { useState, useRef } from 'react';

export default function WhatsAppPreview() {
  const [headerText, setHeaderText] = useState('');
  const [bodyText, setBodyText] = useState('Hello! Welcome to our service.');
  const [footerText, setFooterText] = useState('');
  const [buttons, setButtons] = useState([]);
  const [newButtonText, setNewButtonText] = useState('');
  const [buttonType, setButtonType] = useState('QUICK_REPLY');
  const previewRef = useRef(null);

  const addButton = () => {
    if (newButtonText.trim() && buttons.length < 3) {
      setButtons([...buttons, { text: newButtonText.trim(), type: buttonType }]);
      setNewButtonText('');
    }
  };

  const removeButton = (index) => {
    setButtons(buttons.filter((_, i) => i !== index));
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const downloadPreview = async () => {
    if (!previewRef.current) return;

    try {
      const html2canvas = (await import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm')).default;
      
      const canvas = await html2canvas(previewRef.current, {
        backgroundColor: '#e5ddd5',
        scale: 2,
        logging: false,
        useCORS: true
      });

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `whatsapp-message-preview-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      });
    } catch (error) {
      console.error('Error downloading image:', error);
      alert('Failed to download image. Please try again.');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7)',
      padding: '24px'
    },
    maxWidth: {
      maxWidth: '1280px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '32px',
      textAlign: 'center'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#166534',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px'
    },
    subtitle: {
      color: '#4b5563'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '24px'
    },
    gridLg: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '24px'
    },
    panel: {
      backgroundColor: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      padding: '24px'
    },
    panelTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '24px'
    },
    formGroup: {
      marginBottom: '24px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '8px'
    },
    input: {
      width: '90%',
      padding: '12px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      fontSize: '16px',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    textarea: {
      width: '90%',
      padding: '12px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      fontSize: '16px',
      outline: 'none',
      transition: 'border-color 0.2s',
      resize: 'none',
      fontFamily: 'inherit'
    },
    charCount: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '4px'
    },
    select: {
      width: '100%',
      padding: '8px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '16px',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    buttonList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '16px'
    },
    buttonItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px',
      backgroundColor: '#f9fafb',
      borderRadius: '8px'
    },
    buttonItemText: {
      flex: 1
    },
    buttonText: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151'
    },
    buttonType: {
      fontSize: '12px',
      color: '#6b7280',
      marginLeft: '8px'
    },
    removeBtn: {
      padding: '4px',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      borderRadius: '50%',
      transition: 'background-color 0.2s'
    },
    addButtonContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    addButtonRow: {
      display: 'flex',
      gap: '8px'
    },
    addButtonInput: {
      flex: 1,
      padding: '8px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '16px',
      outline: 'none'
    },
    addBtn: {
      padding: '8px 16px',
      backgroundColor: '#22c55e',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'background-color 0.2s'
    },
    addBtnDisabled: {
      backgroundColor: '#d1d5db',
      cursor: 'not-allowed'
    },
    infoBox: {
      backgroundColor: '#eff6ff',
      border: '1px solid #bfdbfe',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '24px'
    },
    infoTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1e40af',
      marginBottom: '8px'
    },
    infoList: {
      fontSize: '12px',
      color: '#1e40af',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    downloadBtn: {
      width: '100%',
      padding: '16px 24px',
      background: 'linear-gradient(to right, #22c55e, #16a34a)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      transition: 'background 0.2s'
    },
    downloadBtnDisabled: {
      background: 'linear-gradient(to right, #d1d5db, #9ca3af)',
      cursor: 'not-allowed'
    },
    previewBg: {
      backgroundColor: '#e5ddd5',
      borderRadius: '16px',
      padding: '24px',
      minHeight: '600px',
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='%23e5ddd5'/%3E%3Cpath d='M30 15l15 15-15 15-15-15z' fill='%23d9d2ca' fill-opacity='0.3'/%3E%3C/svg%3E\")"
    },
    previewContainer: {
      display: 'flex',
      justifyContent: 'flex-end'
    },
    messageBubble: {
      maxWidth: '384px'
    },
    bubble: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden'
    },
    bubbleHeader: {
      backgroundColor: '#f3f4f6',
      padding: '12px 16px',
      borderBottom: '1px solid #e5e7eb'
    },
    bubbleHeaderText: {
      fontWeight: '600',
      color: '#1f2937'
    },
    bubbleBody: {
      padding: '12px 16px'
    },
    bubbleBodyText: {
      color: '#1f2937',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word'
    },
    bubbleFooter: {
      padding: '0 16px 12px 16px'
    },
    bubbleFooterText: {
      fontSize: '12px',
      color: '#6b7280'
    },
    buttonsContainer: {
      borderTop: '1px solid #e5e7eb'
    },
    messageButton: {
      width: '100%',
      padding: '12px 16px',
      textAlign: 'center',
      color: '#00a5f4',
      fontWeight: '500',
      backgroundColor: 'transparent',
      border: 'none',
      borderBottom: '1px solid #e5e7eb',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    messageButtonLast: {
      borderBottom: 'none'
    },
    timestamp: {
      padding: '0 16px 8px 16px',
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: '4px'
    },
    timestampText: {
      fontSize: '12px',
      color: '#6b7280'
    },
    tail: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: '-8px',
      marginRight: '8px'
    },
    warning: {
      marginTop: '16px',
      textAlign: 'center',
      fontSize: '14px',
      color: '#6b7280'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <h1 style={styles.title}>
            <MessageCircleIcon />
            WhatsApp Interactive Message Builder
          </h1>
          <p style={styles.subtitle}>Create interactive button messages and download the preview</p>
        </div>

        <div style={window.innerWidth >= 1024 ? styles.gridLg : styles.grid}>
          {/* Editor Panel */}
          <div style={styles.panel}>
            <h2 style={styles.panelTitle}>Message Editor</h2>

            {/* Header */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Header (Optional)
              </label>
              <input
                type="text"
                value={headerText}
                onChange={(e) => setHeaderText(e.target.value)}
                placeholder="Enter header text..."
                maxLength={60}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <p style={styles.charCount}>{headerText.length}/60 characters</p>
            </div>

            {/* Body Text */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Message Body *
              </label>
              <textarea
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="Enter your message..."
                rows={5}
                maxLength={1024}
                style={styles.textarea}
                onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <p style={styles.charCount}>{bodyText.length}/1024 characters</p>
            </div>

            {/* Footer */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Footer (Optional)
              </label>
              <input
                type="text"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                placeholder="Enter footer text..."
                maxLength={60}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <p style={styles.charCount}>{footerText.length}/60 characters</p>
            </div>

            {/* Buttons Section */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Buttons (Max 3) *
              </label>
              
              <div style={styles.buttonList}>
                {buttons.map((btn, idx) => (
                  <div key={idx} style={styles.buttonItem}>
                    <div style={styles.buttonItemText}>
                      <span style={styles.buttonText}>{btn.text}</span>
                      <span style={styles.buttonType}>({btn.type})</span>
                    </div>
                    <button
                      onClick={() => removeButton(idx)}
                      style={styles.removeBtn}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#fee2e2'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <XIcon />
                    </button>
                  </div>
                ))}
              </div>

              {buttons.length < 3 && (
                <div style={styles.addButtonContainer}>
                  <select
                    value={buttonType}
                    onChange={(e) => setButtonType(e.target.value)}
                    style={styles.select}
                    onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  >
                    <option value="QUICK_REPLY">Quick Reply</option>
                    <option value="URL">URL Button</option>
                    <option value="PHONE_NUMBER">Call Button</option>
                  </select>
                  
                  <div style={styles.addButtonRow}>
                    <input
                      type="text"
                      value={newButtonText}
                      onChange={(e) => setNewButtonText(e.target.value)}
                      placeholder="Button text..."
                      maxLength={20}
                      style={styles.addButtonInput}
                      onKeyPress={(e) => e.key === 'Enter' && addButton()}
                      onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                    <button
                      onClick={addButton}
                      disabled={!newButtonText.trim() || buttons.length >= 3}
                      style={{
                        ...styles.addBtn,
                        ...(!newButtonText.trim() || buttons.length >= 3 ? styles.addBtnDisabled : {})
                      }}
                      onMouseEnter={(e) => {
                        if (newButtonText.trim() && buttons.length < 3) {
                          e.target.style.backgroundColor = '#16a34a';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (newButtonText.trim() && buttons.length < 3) {
                          e.target.style.backgroundColor = '#22c55e';
                        }
                      }}
                    >
                      <PlusIcon />
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div style={styles.infoBox}>
              <h3 style={styles.infoTitle}>Meta WhatsApp Guidelines</h3>
              <ul style={styles.infoList}>
                <li>• Body text: Required, max 1024 characters</li>
                <li>• Header: Optional, max 60 characters</li>
                <li>• Footer: Optional, max 60 characters</li>
                <li>• Buttons: Max 3, each max 20 characters</li>
                <li>• Interactive messages require at least 1 button</li>
              </ul>
            </div>

            {/* Download Button */}
            <button
              onClick={downloadPreview}
              disabled={buttons.length === 0 || !bodyText}
              style={{
                ...styles.downloadBtn,
                ...(buttons.length === 0 || !bodyText ? styles.downloadBtnDisabled : {})
              }}
              onMouseEnter={(e) => {
                if (buttons.length > 0 && bodyText) {
                  e.target.style.background = 'linear-gradient(to right, #16a34a, #15803d)';
                }
              }}
              onMouseLeave={(e) => {
                if (buttons.length > 0 && bodyText) {
                  e.target.style.background = 'linear-gradient(to right, #22c55e, #16a34a)';
                }
              }}
            >
              <DownloadIcon />
              Download Preview as Image
            </button>
          </div>

          {/* Preview Panel */}
          <div style={styles.panel}>
            <h2 style={styles.panelTitle}>Live Preview</h2>
            
            <div ref={previewRef} style={styles.previewBg}>
              <div style={styles.previewContainer}>
                <div style={styles.messageBubble}>
                  {/* Message Bubble */}
                  <div style={styles.bubble}>
                    {/* Header */}
                    {headerText && (
                      <div style={styles.bubbleHeader}>
                        <p style={styles.bubbleHeaderText}>{headerText}</p>
                      </div>
                    )}

                    {/* Body */}
                    <div style={styles.bubbleBody}>
                      <p style={styles.bubbleBodyText}>
                        {bodyText || 'Your message will appear here...'}
                      </p>
                    </div>

                    {/* Footer */}
                    {footerText && (
                      <div style={styles.bubbleFooter}>
                        <p style={styles.bubbleFooterText}>{footerText}</p>
                      </div>
                    )}

                    {/* Buttons */}
                    {buttons.length > 0 && (
                      <div style={styles.buttonsContainer}>
                        {buttons.map((btn, idx) => (
                          <button
                            key={idx}
                            style={{
                              ...styles.messageButton,
                              ...(idx === buttons.length - 1 ? styles.messageButtonLast : {})
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#f9fafb'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                          >
                            {btn.type === 'URL' && '🔗'}
                            {btn.type === 'PHONE_NUMBER' && '📞'}
                            {btn.text}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Timestamp */}
                    <div style={styles.timestamp}>
                      <span style={styles.timestampText}>{getCurrentTime()}</span>
                      <svg viewBox="0 0 16 15" width="16" height="15" style={{ color: '#3b82f6' }}>
                        <path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.88a.32.32 0 0 1-.484.032l-.358-.325a.319.319 0 0 0-.484.032l-.378.48a.418.418 0 0 0 .036.54l1.32 1.267a.32.32 0 0 0 .484-.034l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.88a.32.32 0 0 1-.484.032L1.892 7.77a.366.366 0 0 0-.516.005l-.423.433a.364.364 0 0 0 .006.514l3.255 3.185a.32.32 0 0 0 .484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"/>
                      </svg>
                    </div>
                  </div>

                  {/* Tail */}
                  <div style={styles.tail}>
                    <svg viewBox="0 0 8 13" height="13" width="8">
                      <path opacity=".13" d="M5.188 1H0v11.193l6.467-8.625C7.526 2.156 6.958 1 5.188 1z"/>
                      <path fill="white" d="M5.188 0H0v11.193l6.467-8.625C7.526 1.156 6.958 0 5.188 0z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {buttons.length === 0 && (
              <div style={styles.warning}>
                ⚠️ Add at least one button to create a valid interactive message
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple icon components to replace lucide-react
function MessageCircleIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}