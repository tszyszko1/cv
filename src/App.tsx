import React, { useRef } from 'react';
import './App.css';
import CVComponent from './CVComponent';

function App() {
  // @ts-ignore
  const cvRef = useRef(); // Create a ref to attach to the CV container

  const handleDownloadPdf = async () => {
    const cvElement = cvRef.current;
    if (!cvElement) return;

    // Create a clone of the element to avoid modifying the original DOM if needed
    // For simple cases, direct outerHTML is fine.
    //@ts-ignore
    const htmlContent = cvElement.outerHTML;
    const cssFileName = 'App.css'; // Make sure this matches your CSS file name

    try {
      const response = await fetch('http://localhost:3001/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ htmlContent, cssFileName }), // Send both HTML and CSS filename
      });

      if (!response.ok) {
        // Log the response text from the server for more details on error
        const errorText = await response.text();
        throw new Error(`PDF generation failed: ${response.status} - ${errorText}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Tomasz_Szyszko_CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      console.error("Error generating PDF:", error);
      // Optionally, display a user-friendly message
      alert(`Could not download PDF. Error: ${error.message}`);
    }
  };

  return (
    <div> {/* Wrapper div for button and CV */}
      <div style={{ textAlign: 'center', margin: '20px' }}>
        <button onClick={handleDownloadPdf} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          Download CV as PDF
        </button>
      </div>

      {/* Attach the ref to the main container of your CV content */}
      {/* @ts-ignore */}
      <div ref={cvRef} className="container">
        <CVComponent />
      </div> {/* End of cvRef div */}
    </div>
  );
}

export default App;
