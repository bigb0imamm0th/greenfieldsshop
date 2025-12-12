"use client";

import { CldImage } from 'next-cloudinary';

/**
 * Example component showing how to use CldImage from next-cloudinary
 * 
 * Usage:
 * <CloudinaryImageExample 
 *   src="your-cloudinary-image-id" 
 *   width={500} 
 *   height={500} 
 * />
 */
export default function CloudinaryImageExample({ 
  src = "cld-sample-5", // Default to sample image, replace with your Cloudinary image ID
  width = 500,
  height = 500,
  className = "",
  alt = "Cloudinary Image"
}) {
  return (
    <CldImage
      src={src} // Use your Cloudinary image ID here
      width={width}
      height={height}
      className={className}
      alt={alt}
      crop={{
        type: 'auto',
        source: true
      }}
    />
  );
}

