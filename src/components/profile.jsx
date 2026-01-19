import React from "react";

function Profile({ name, age }) {
  return (
    <div>
      <h4>Name: {name}</h4>
      <p>Age: {age}</p>
    </div>
  );
}

export default Profile;
