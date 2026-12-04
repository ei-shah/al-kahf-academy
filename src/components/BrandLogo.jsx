
import React, { useState } from 'react';

export default function BrandLogo() {
  const [imgMissing, setImgMissing] = useState(false);

  return (
    <span className="official-logo-slot">
      {!imgMissing ? (
        <img
          src="/images/logo.png"
          alt="Al-Kahf Academy Official Logo"
          className="official-logo-img"
          onError={() => setImgMissing(true)}
        />
      ) : (
        <span className="official-logo-placeholder">
          Official Logo
        </span>
      )}

      <strong>Al-Kahf Academy</strong>
    </span>
  );
}
