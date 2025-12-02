import { useEffect } from 'react';

const RoomVO = () => {
    useEffect(() => {
        // Create script element
        const script = document.createElement('script');
        script.async = true;
        script.id = 'roomvoAssistant';
        script.type = 'text/javascript';
        script.dataset.locale = 'en-gb';
        script.dataset.position = 'middle-right';
        script.src = 'https://www.roomvo.com/static/scripts/b2b/common/assistant.js';
    
        // Append script to body
        document.body.appendChild(script);
    return () => {
        document.body.removeChild(script);
      };
    }, []); // Empty array ensures this effect runs only once after the initial render
}

export default RoomVO