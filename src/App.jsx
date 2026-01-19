import React from "react";
import Header from "./components/header";
import UserCard from "./components/UserCard";
import CounterFunction from "./components/CounterFunction";
import CounterClass from "./components/CounterClass";
import Profile from "./components/profile";
import Bag from "./components/bag";

const person = {
  name: "thangam ma'am",
  age: 35,
};

const product = {
  pname:"school-bag",
  price:1500,
  productquantity_instock:50,
  productquantity_purchased:1,
};
function App() {
  return (
    <>
      <Header
        title="React Basics Practical"
        subtitle="Functional & Class COMPONENTS, Props, State & Fragments"
      />

      <UserCard name="ADITYA" role="Developer" />
      <CounterFunction />
      <hr />
      <CounterClass />
      <UserCard name="HARSHA" role="Designer" />

    <CounterFunction />
    <hr />
    <CounterClass />
      <hr />
   <h3>Advisor</h3>
    <Profile {...person} />
    <h3>Product Details</h3>
    <Bag {...product}/>
   
  </>
  );
}

export default App;