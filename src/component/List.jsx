import { useState, useEffect } from "react";

function List() {
  const [places, setPlaces] = useState([]);

  const locations = [
    { name: "Kochi", lat: 9.9312, lng: 76.2673 },
    { name: "Thrissur", lat: 10.5276, lng: 76.2144 },
    { name: "Irinjalakuda", lat: 10.3424, lng: 76.2112 },
    { name: "Alappuzha", lat: 9.4981, lng: 76.3388 },
    { name: "Palakkad", lat: 10.7867, lng: 76.6548 },
    { name: "Chalakudy", lat: 10.3007, lng: 76.3376 },
    { name: "Kozhikode", lat: 11.2588, lng: 75.7804 },
    { name: "Guruvayur", lat: 10.5946, lng: 76.0411 },
    { name: "Trivandrum", lat: 8.5241, lng: 76.9366 },
    { name: "Angamaly", lat: 10.1906, lng: 76.3879 }
  ];

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        const sortedPlaces = locations
          .map((place) => ({
            ...place,
            distance: calculateDistance(
              userLat,
              userLng,
              place.lat,
              place.lng
            ),
          }))
          .sort((a, b) => a.distance - b.distance);

        setPlaces(sortedPlaces);
      },
      (error) => alert(error.message)
    );
  };
  useEffect(() => {
    getLocation();
  }, []);

 

  return (
    <>
      <button
        onClick={getLocation}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
         My Location
      </button>

      <ul className="mt-4  max-w-md">
        {places.map((place, index) => (
          <li
            key={index}
            className="p-2 flex justify-between"
          >
            <span>{place.name}</span>
            <span>{place.distance.toFixed(2)} km</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default List;