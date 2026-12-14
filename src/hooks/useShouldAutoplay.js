import { useEffect, useState } from 'react';

export function useShouldAutoplay() {
  const [shouldAutoplay, setShouldAutoplay] = useState(false);

  useEffect(() => {
    const connection = navigator.connection;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updatePreference = () => {
      const slowConnection =
        connection?.saveData ||
        ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
      const unknownMobileConnection =
        !connection?.effectiveType && window.matchMedia('(max-width: 768px)').matches;

      setShouldAutoplay(
        !slowConnection && !unknownMobileConnection && !motionPreference.matches,
      );
    };

    updatePreference();
    connection?.addEventListener('change', updatePreference);
    motionPreference.addEventListener('change', updatePreference);

    return () => {
      connection?.removeEventListener('change', updatePreference);
      motionPreference.removeEventListener('change', updatePreference);
    };
  }, []);

  return shouldAutoplay;
}
