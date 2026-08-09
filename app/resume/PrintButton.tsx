'use client';

import { useEffect } from 'react';
import { Download } from 'lucide-react';

const RESUME_FILENAME = 'AmarnathSathaniResume';

export default function PrintButton() {
    useEffect(() => {
        const before = () => {
            (window as any).__origTitle = document.title;
            document.title = RESUME_FILENAME;
        };
        const after = () => {
            if ((window as any).__origTitle) {
                document.title = (window as any).__origTitle;
            }
        };
        window.addEventListener('beforeprint', before);
        window.addEventListener('afterprint', after);
        return () => {
            window.removeEventListener('beforeprint', before);
            window.removeEventListener('afterprint', after);
        };
    }, []);

    const handlePrint = () => window.print();

    return (
        <button onClick={handlePrint} className="toolbar-btn">
            <Download size={16} /> Save as PDF
        </button>
    );
}
