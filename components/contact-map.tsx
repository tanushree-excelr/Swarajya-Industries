"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-soft-lg overflow-hidden"
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-royal/10 rounded-2xl p-2">
            <MapPin className="w-5 h-5 text-royal" />
          </div>
          <div>
            <h3 className="font-semibold text-steel">Our Location</h3>
            <p className="text-sm text-gray-600">MIDC / Workshop / Location</p>
          </div>
        </div>
      </div>
      
      {/* Map Placeholder */}
      <div className="relative h-96 bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft-lg max-w-md mx-4">
              <MapPin className="w-12 h-12 text-royal mx-auto mb-4" />
              <h4 className="font-semibold text-steel mb-2">Map View</h4>
              <p className="text-sm text-gray-600 mb-4">
                Interactive map will be embedded here
              </p>
              <div className="bg-gray-200 rounded-xl h-48 flex items-center justify-center">
                <p className="text-gray-500 text-sm">
                  Google Maps / Static Map Placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(27, 75, 156, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(27, 75, 156, 0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
      </div>
      
      <div className="p-6 bg-gray-50">
        <p className="text-sm text-gray-600 text-center">
          <span className="font-medium">Directions:</span> Use the map above to
          find directions to our workshop. For detailed directions, please call
          us.
        </p>
      </div>
    </motion.div>
  );
}

