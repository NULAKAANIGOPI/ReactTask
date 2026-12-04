import React from 'react';
import "./card.css";
export default function Card(amazon) {
    return (
        <div>
            <div className='container'>
                <h1>{amazon.head}</h1>
                <img src={amazon.url} alt="anything"/>
                <h2>{amazon.phonename}</h2>
            </div>
        </div>
    )
}
