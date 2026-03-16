import React from 'react';
import { Link } from 'react-router-dom';
import './MainPage.css';
import Body from '../components/body/Body';
import technologyCards from '../data/technologyCards';

function MainPage() {
  return (
    <Body>
      <div className="main-page container">
        <div className="main-page-cards">
          {technologyCards.map((card) => (
            <Link key={card.slug} to={`/tech/${card.slug}`} className="main-page-card-link">
              <div className="main-page-card">
                <h2>{card.title}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Body>
  );
}

export default MainPage;
