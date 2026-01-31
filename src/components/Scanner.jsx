import { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const Scanner = ({ onScanSuccess, onScanError }) => {
    const scannerRef = useRef(null);

    useEffect(() => {
        // Prevent double initialization in strict mode
        if (!scannerRef.current) {
            scannerRef.current = new Html5QrcodeScanner(
                "reader",
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                    showTorchButtonIfSupported: true
                },
            /* verbose= */ false
            );

            scannerRef.current.render(
                (decodedText, decodedResult) => {
                    // Stop scanning after success if needed, or just pass data
                    // For this MVP we might want to let the parent handle clearing
                    if (onScanSuccess) {
                        onScanSuccess(decodedText, decodedResult);
                    }
                },
                (errorMessage) => {
                    console.warn("Scan error:", errorMessage);
                }
            );
        }

        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => {
                    console.error("Failed to clear html5-qrcode scanner. ", error);
                });
                scannerRef.current = null;
            }
        };
    }, [onScanSuccess, onScanError]);

    return (
        <div className="scanner-container fade-in">
            <div id="reader" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', borderRadius: '16px', overflow: 'hidden' }}></div>
            <p style={{ textAlign: 'center', marginTop: '1rem', opacity: 0.7 }}>
                Apunta la cámara al código de barras
            </p>
        </div>
    );
};

export default Scanner;
