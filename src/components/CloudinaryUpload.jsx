"use client";

"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';

export default function CloudinaryUpload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [preview, setPreview] = useState('');

  function handleFileChange(event) {
    const selected = event.target.files?.[0];
    setFile(selected);
    if (selected) {
      setPreview(URL.createObjectURL(selected));
    } else {
      setPreview('');
    }
  }

  async function handleUpload() {
    if (!file) return;

    setStatus({ state: 'loading', message: 'Creating signature...' });
    const publicId = `product-${Date.now()}`;

    try {
      const signatureResponse = await fetch('/api/cloudinary-signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicId }),
      });

      if (!signatureResponse.ok) {
        throw new Error('Signature request failed. Check Cloudinary env vars.');
      }

      const signaturePayload = await signatureResponse.json();

      const data = new FormData();
      data.append('file', file);
      data.append('api_key', signaturePayload.apiKey);
      data.append('timestamp', signaturePayload.timestamp);
      data.append('folder', signaturePayload.folder);
      data.append('signature', signaturePayload.signature);
      if (signaturePayload.publicId) {
        data.append('public_id', signaturePayload.publicId);
      }

      setStatus({ state: 'uploading', message: 'Uploading to Cloudinary...' });

      const cloudinaryResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signaturePayload.cloudName}/image/upload`,
        {
          method: 'POST',
          body: data,
        },
      );

      if (!cloudinaryResponse.ok) {
        throw new Error('Cloudinary upload failed');
      }

      const uploaded = await cloudinaryResponse.json();
      setStatus({ state: 'success', message: `Uploaded: ${uploaded.secure_url}` });
    } catch (error) {
      setStatus({ state: 'error', message: error.message });
    }
  }

  return (
    <div className="panel upload-panel">
      <h3>Upload brand assets</h3>
      <p style={{ color: 'var(--muted)' }}>
        Uses a signed request from Next.js API Route + Cloudinary SDK.
      </p>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{ borderRadius: '16px', marginTop: '1rem', maxHeight: 200, objectFit: 'cover' }}
        />
      )}
      <button className="btn btn-secondary" type="button" onClick={handleUpload} disabled={!file}>
        Upload to Cloudinary
      </button>
      {status.state !== 'idle' && (
        <p
          className="status-chip"
          style={{
            marginTop: '1rem',
            color: status.state === 'error' ? '#be123c' : 'var(--accent-dark)',
          }}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}

