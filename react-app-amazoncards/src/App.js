// import React from 'react';
// import './App.css';
// import Card from './MyComponents/Card';
// function App() {
//   return (
//     <>
//       <div className='card-wrapper'>
//         <Card url="assets\one+6.webp" head="ENDURANCE CHAMPION BATTERY POWERHOUSE" phonename="OnePlus Nord6" />
//         <Card url="assets\SamS26.webp" head="SMART PHONE OF THE YEAR" phonename="Samsung S26" />
//         <Card url="assets\RedmiTurbo.webp" head="POWERHOUSE ICON MID RANGE SMARTPHONE" phonename="RedmiTurbo" />
//         <Card url="assets\Xiaomi17.webp" head="BEST CAMERA SMART PHONE" phonename="Xiaomi17" />
//         <Card url="assets\iqoo15R.webp" head="BEST GAMING SMART PHONE" phonename="Iqoo 15R" />
//         <Card url="assets\iqooZ11.webp" head="BEST ENTRY LEVEL 5G SMART PHONE" phonename="Iqoo Z11" />
//         <Card url="assets\nothing.webp" head="BEST ABD GOOD LOOKING PHONE" phonename="NOTHING PHONE" />
//         <Card url="assets\nordce6.png" head="BEST ALL ROUNDER MIDRANGE PHONE" phonename="ONEPLUS NORD CE6" />
//         <Card url="assets\galaxym17.jpg" head="ENTERTAINMENT ICON MID RANGE SMARTPHONE" phonename="SAMSUNG GALAXY M17" />
//         <Card url="assets\oneplusn6x.webp" head="BEST DEBUT SMART PHONE SERIES" phonename="ONEPLUS N6X" />
//         <Card url="assets\lava.webp" head="HIDDEN GEM OF THE YEAR" phonename="LAVA BOLD N2" />
//         <Card url="assets\redmia7.webp" head="DESIGN ICON BUDGET SMARTPHONE" phonename="REDMI A7 PRO" />

//       </div>
//     </>
//   );
// }

import React from 'react';
import './App.css';
import Card from './MyComponents/Card';
let amazoncard = [
  { url: "assets/one+6.webp", head: "ENDURANCE CHAMPION BATTERY POWERHOUSE", phonename: "OnePlus Nord6" },
  { url: "assets/SamS26.webp", head: "SMART PHONE OF THE YEAR", phonename: "Samsung S26" },
  { url: "assets/RedmiTurbo.webp", head: "POWERHOUSE ICON MID RANGE SMARTPHONE", phonename: "RedmiTurbo" },
  { url: "assets/Xiaomi17.webp", head: "BEST CAMERA SMART PHONE", phonename: "Xiaomi17" },
  { url: "assets/iqoo15R.webp", head: "BEST GAMING SMART PHONE", phonename: "Iqoo 15R" },
  { url: "assets/iqooZ11.webp", head: "BEST ENTRY LEVEL 5G SMART PHONE", phonename: "Iqoo Z11" },
  { url: "assets/nothing.webp", head: "BEST ABD GOOD LOOKING PHONE", phonename: "NOTHING PHONE" },
  { url: "assets/nordce6.png", head: "BEST ALL ROUNDER MIDRANGE PHONE", phonename: "ONEPLUS NORD CE6" },
  { url: "assets/galaxym17.jpg", head: "ENTERTAINMENT ICON MID RANGE SMARTPHONE", phonename: "SAMSUNG GALAXY M17" },
  { url: "assets/oneplusn6x.webp", head: "BEST DEBUT SMART PHONE SERIES", phonename: "ONEPLUS N6X" },
  { url: "assets/lava.webp", head: "HIDDEN GEM OF THE YEAR", phonename: "LAVA BOLD N2" },
  { url: "assets/redmia7.webp", head: "DESIGN ICON BUDGET SMARTPHONE", phonename: "REDMI A7 PRO" }
]
export default function App() {
  return (
    <>
      <div className='card-wrapper'>
         {amazoncard.map((cv)=>{
             return <Card  head={cv.head} url={cv.url} phonename={cv.phonename} />
         })}
      </div>
    </>
  );
}
