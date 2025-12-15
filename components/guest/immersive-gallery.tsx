"use client"

import { useState } from "react"
import Image from "next/image"

export function ImmersiveGallery({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="w-full">
      {/* Hero Image */}
      <div className="relative w-full h-[60vh]">
        <Image
          src={images[selectedImage] || "/placeholder.svg"}
          alt="Room view"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Mosaic Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {images.slice(1).map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index + 1)}
              className="glass-card-light overflow-hidden aspect-square hover:scale-105 transition-transform"
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Room view ${index + 2}`}
                width={200}
                height={200}
                className="object-cover w-full h-full"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
