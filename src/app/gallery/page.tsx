"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X } from "lucide-react"; // shadcn/lucide icon

// Sample images (replace with real images in /public/assets/gallery/)
const images = [
  { src: "/assets/Image-1.png", title: "Event 1" },
  { src: "/assets/Image-2.png", title: "Event 2" },
  { src: "/assets/Image-1.png", title: "Event 3" },
  { src: "/assets/Image-1.png", title: "Event 4" },
  { src: "/assets/Image-1.png", title: "Event 5" },
  { src: "/assets/Image-1.png", title: "Event 6" },
];

export default function GalleryPage() {
  const [currentImg, setCurrentImg] = useState<string | null>(null);

  return (
    <section className="w-full text-center text-white py-12 px-4">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-8">Image Gallery</h1>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((img, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="cursor-pointer rounded-lg overflow-hidden shadow-lg"
                onClick={() => setCurrentImg(img.src)}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  width={500}
                  height={300}
                  className="object-cover w-full h-64"
                />
              </motion.div>
            </DialogTrigger>

            {/* Lightbox Dialog */}
            <DialogContent className="max-w-3xl p-0 bg-transparent border-0 shadow-none">
              <button
                onClick={() => setCurrentImg(null)}
                className="absolute top-4 right-4 z-50 text-white hover:text-gray-300"
              >
                <X size={28} />
              </button>
              {currentImg && (
                <Image
                  src={currentImg}
                  alt="Selected"
                  width={900}
                  height={600}
                  className="w-full h-auto rounded-lg"
                />
              )}
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  );
}
