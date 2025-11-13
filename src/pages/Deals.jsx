import React from 'react'
import './Deals.css';
import OrderBar from '../components/OrderBar'; // <-- Import
import screenshots from '../images/screenshots.png';
import CHKZINGER from '../images/CHKZINGER.jpg';
import ADDCHK99 from '../images/ADDCHK99.jpg';           
import BIGSAVE from '../images/BIGSAVE.jpg';
import PHP75 from '../images/PHP75.jpg';
import VEGZINGER from '../images/VEGZINGER.jpg';
import FREEROLL from '../images/FREEROLL.jpg';

// Accept onAddItem as a prop
const Deals = ({ onAddItem }) => {

  const handleStartOrder = () => {
    // You can customize this action
    onAddItem({ name: 'Start Order clicked', price: 0 });
  };

  // Data for the deals to avoid repetition
  const deals = [
    { img: CHKZINGER, title: 'Free Classic Zinger', text: 'Min. Order Value 499' },
    { img: ADDCHK99, title: '2 pc Hot & Crispy @ Rs 99', text: 'Min. Order Value 499' },
    { img: BIGSAVE, title: 'Upto Rs 100 off', text: 'Min. Order Value 499' },
    { img: PHP75, title: 'Rs 75 Off', text: 'Min. Order Value 499' },
    { img: VEGZINGER, title: 'Free Veg Zinger', text: 'Min. Order Value 499' },
    { img: FREEROLL, title: 'Free Double Chicken Roll', text: 'Min. Order Value 499' },
  ];

  return (
    <div className="deals-page">
        <OrderBar onStartOrder={handleStartOrder} />
    
        <div className='hero-image-container'>
          <img src={screenshots} alt="Deals" className="img-fluid"/>
        </div>

        <div className="container page-container">
          <h2>Save More as you order</h2>
          <div className='row'>
            {deals.map((deal, index) => (
              // Added responsive columns for medium and small screens
              <div key={index} className="col-lg-4 col-md-6 mb-4 d-flex justify-content-center">
                <div className="card" style={{ width: '20rem' }}>
                  <img src={deal.img} className="card-img-top" alt={deal.title}/>
                  <div className="card-body">
                    <h5 className="card-title">{deal.title}</h5>
                    <p className="card-text">{deal.text}</p>
                    {/* Use the new button class and the passed-in function */}
                    <button 
                      className='action-btn'
                      onClick={() => onAddItem({ name: deal.title })}
                    >
                      Apply Offers
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </div>
  )
}

export default Deals