import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Hero = () => {
  const [propertyData, setPropertyData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/properties");
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        const result = await res.json();
        setPropertyData(result);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProperties();
  }, []);

  return (
    <>
      <div className="flex justify-end">
        <h2 className="m-2">
          <Link to={"/login"}>Log In</Link>
        </h2>
        <h2 className="m-2">
          <Link to={"/signup"}>Sign Up</Link>
        </h2>
      </div>
      <div className="border border-black text-center">
        <h1>Find or Share Workspaces Near You — Anytime, Anywhere.</h1>
        <h3>
          Book a quiet study desk or earn extra income by sharing your space.
        </h3>

        <div className="flex justify-center m-5">
          <div className="border border-gray-700 m-3">Find Desk</div>

          <div className="border border-gray-700 m-3">
            <Link to="/add-your-desk">List Your Desk</Link>
          </div>
        </div>

        {/* Conditional rendering */}
        {error && <h1>Error: {error}</h1>}
        {!error && !propertyData && <h1>Loading...</h1>}

        {/* Show property data */}
        {propertyData && (
          <div>
            <h1>Property Data</h1>
            <div className="flex">
              {propertyData.map((property, index) => (
                <div key={index} className="border border-black  m-3">
                  <h1>{property.title}</h1>
                  <p>{property.description}</p>
                  <p>{property.amenities.join(", ")}</p>
                  <img src={property.images[0]}></img>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Hero;
