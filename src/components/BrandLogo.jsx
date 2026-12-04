import React, { useState } from 'react';

/**
 * Renders ONLY the official Al-Kahf Academy logo from /public/logo/alkahf-logo.png.
 * Never generates a synthetic monogram or replacement Islamic symbol.
 */
export default function BrandLogo() {
  const [imgMissing, setImgMissing] = useState(false);

  return (
    <span className="official-logo-slot">
      {!imgMissing ? (
        <img
          src="public/images/logo.png"
          alt="Al-Kahf Academy Official Logo"
          className="official-logo-img"
          onError={() => setImgMissing(true)}
        />
      ) : (
        <span
          className="official-logo-placeholder"
          title="Place official logo at public/logo/alkahf-logo.png"
        >
          <strong>Al-Kahf Academy</strong>
          <span>Official Logo Slot (/public/logo/alkahf-logo.png)</span>
        </span>
      )}
        <strong>Al-Kahf Academy</strong>
    </span>
  );
}
