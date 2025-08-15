import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";

// Cloudinary Upload Function
const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "SpotDesk"); // replace
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/drho29em6/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );
  const data = await res.json();
  return data.secure_url; // return URL
};

// Geocoding Function (Nominatim)
const getLatLongFromAddress = async (address) => {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      address
    )}&limit=1`,
    {
      headers: {
        "User-Agent": "SpotDesk/1.0 (singhsatnam050804@gmail.com)", // required by OSM
      },
    }
  );
  const data = await res.json();
  if (data.length > 0) {
    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
    };
  }
  return null;
};

const AddNewDesk = () => {
  return (
    <Formik
      initialValues={{
        title: "",
        description: "",
        address: "",
        amenities: [],
        approvalRequired: false,
        images: [],
      }}
      validate={(values) => {
        const errors = {};
        if (!values.title) errors.title = "Title is required";
        if (!values.description) errors.description = "Description is required";
        if (!values.address) errors.address = "Address is required";
        if (values.amenities.length === 0)
          errors.amenities = "Select at least one amenity";
        return errors;
      }}
      onSubmit={async (values) => {
        // Step 1: Upload images
        const uploadedUrls = await Promise.all(
          values.images.map(async (file) => {
            if (!file) return null;
            return await uploadImageToCloudinary(file);
          })
        );
        const cleanUrls = uploadedUrls.filter(Boolean);

        // Step 2: Get lat/lon from address
        const coords = await getLatLongFromAddress(values.address);
        if (!coords) {
          alert("Could not find location for the given address");
          return;
        }

        // Step 3: Create final payload
        const finalData = {
          ...values,
          images: cleanUrls,
          lat: coords.lat,
          lng: coords.lon,
        };
        console.log(finalData);

        // Step 4: Send to backend
        const res = await fetch("http://localhost:3000/api/properties", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(finalData),
        });

        if (res.ok) {
          alert("Property added successfully!");
        } else {
          alert("Error adding property");
        }
      }}
    >
      {({ values, setFieldValue }) => (
        <Form className="flex flex-col gap-4 max-w-lg mx-auto p-6 border rounded-lg">
          <h1 className="font-bold text-xl">Property Information</h1>

          {/* Title */}
          <Field
            name="title"
            placeholder="Enter title"
            className="border p-2 rounded"
          />
          <ErrorMessage name="title" component="div" className="text-red-500" />

          {/* Description */}
          <Field
            as="textarea"
            name="description"
            placeholder="Enter property description"
            rows="4"
            className="w-full border rounded p-2"
          />
          <ErrorMessage
            name="description"
            component="div"
            className="text-red-500"
          />

          {/* Address */}
          <Field
            name="address"
            placeholder="Enter address"
            className="border p-2 rounded"
          />
          <ErrorMessage
            name="address"
            component="div"
            className="text-red-500"
          />

          {/* Amenities */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Select Amenities
            </label>
            <div className="flex flex-wrap gap-4">
              {["WiFi", "Parking", "AC", "Power Backup"].map((amenity) => (
                <label key={amenity} className="flex items-center gap-2">
                  <Field
                    type="checkbox"
                    name="amenities"
                    value={amenity}
                    className="accent-blue-600"
                  />
                  {amenity}
                </label>
              ))}
            </div>
            <ErrorMessage
              name="amenities"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Image Upload */}
          <Field name="images">
            {() => (
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(event) => {
                  const files = Array.from(event.target.files);
                  setFieldValue("images", files);
                }}
                className="border p-2"
              />
            )}
          </Field>

          {/* Image Preview */}
          {values.images.length > 0 && (
            <div className="flex gap-4 mt-2 flex-wrap">
              {values.images.map((file, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(file)}
                  alt={`preview-${index}`}
                  className="w-20 h-20 object-cover rounded"
                />
              ))}
            </div>
          )}

          {/* Toggle */}
          <Field name="approvalRequired">
            {({ field, form }) => (
              <div className="flex items-center justify-between">
                <label
                  htmlFor="approvalRequired"
                  className="text-gray-700 font-medium"
                >
                  Require Owner Approval Before Booking
                </label>
                <div
                  role="switch"
                  aria-checked={field.value}
                  onClick={() =>
                    form.setFieldValue("approvalRequired", !field.value)
                  }
                  className={`cursor-pointer w-12 h-6 flex items-center rounded-full p-1 transition ${
                    field.value ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                      field.value ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            )}
          </Field>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default AddNewDesk;
