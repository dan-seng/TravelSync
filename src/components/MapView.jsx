import React, { useState, useRef, useCallback } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Autocomplete,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "500px",
  borderRadius: "12px",
};

const defaultCenter = { lat: 8.9806, lng: 38.7578 }; // Addis Ababa

export default function MapView() {
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [marker, setMarker] = useState({
    position: defaultCenter,
    title: 'Addis Ababa',
    address: ''
  });
  const autocompleteRef = useRef(null);

  const onPlaceChanged = useCallback(() => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };
        setMapCenter(location);
        setMarker({
          position: location,
          title: place.name || 'Selected location',
          address: place.formatted_address || ''
        });
      } else {
        console.warn("No geometry found for the selected place");
      }
    }
  }, []);

  const onLoad = useCallback((autocomplete) => {
    autocompleteRef.current = autocomplete;
    autocomplete.setFields(['geometry', 'name', 'formatted_address']);
    autocomplete.setComponentRestrictions({ country: 'et' }); // Restrict to Ethiopia
  }, []);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  return (
    <LoadScript
      googleMapsApiKey={apiKey}
      libraries={["places"]}
    >
      <div className="flex flex-col items-center w-full">
        <div className="flex gap-2 mb-4 w-full max-w-md">
          <Autocomplete
            onLoad={onLoad}
            onPlaceChanged={onPlaceChanged}
            options={{
              fields: ['geometry', 'name', 'formatted_address'],
              strictBounds: false,
              types: ['establishment', 'geocode']
            }}
          >
            <input
              type="text"
              placeholder="Search for a place in Ethiopia..."
              className="border border-gray-400 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search for a location"
            />
          </Autocomplete>
        </div>

        <GoogleMap
          mapContainerStyle={containerStyle}
          center={mapCenter}
          zoom={13}
        >
          {marker && (
            <Marker 
              position={marker.position} 
              title={marker.title}
            />
          )}
        </GoogleMap>
      </div>
    </LoadScript>
  );
}
