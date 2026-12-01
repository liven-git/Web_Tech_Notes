import React, { useState } from "react";

function ListAddBeginningEnd() {
  const [country, setCountry] = useState([
    "USA",
    "PAK",
    "India",
    "Bangladesh",
    "China",
  ]);

  const addAtBeginning = () => {
    setCountry(["Russia", ...country]);
  };

  const addAtEnd = () => {
    setCountry([...country, "Russia"]);
  };

  return (
    <>
      <h3>Key and List Example</h3>

      <button onClick={addAtBeginning}>Add At Beginning</button>
      <button onClick={addAtEnd}>Add At End</button>

      {country.map((con, index) => (
        <li key={index}>{con}</li>
      ))}
    </>
  );
}

export default ListAddBeginningEnd;