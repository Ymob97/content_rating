import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      totalRatings: 0 // Initialisation du total
    };
  }

  // Gestionnaire du bouton "Aimer"
  handleLike = () => {
    this.setState(prevState => ({
      likes: prevState.likes + 1,
      totalRatings: prevState.totalRatings + 1 // Incrément du total
    }));
  };

  // Gestionnaire du bouton "Ne pas aimer"
  handleDislike = () => {
    this.setState(prevState => ({
      dislikes: prevState.dislikes + 1,
      totalRatings: prevState.totalRatings + 1 // Incrément du total
    }));
  };

  render() {
    return (
      <div className='content-rating'>
        <h1>Évaluation du contenu textuel</h1>
        <p>
          🏛️ Le gouvernement français a suspendu la réforme des retraites après une pression politique croissante, notamment du Parti socialiste. Cette décision a été prise pour éviter une motion de censure à l'Assemblée nationale.{' '}
          <a
            href="https://www.lefigaro.fr/politique/2025/10/15/sous-la-pression-de-la-gauche-lecornu-suspend-la-reforme-des-retraites-la-censure-s-eloigne-2025-10-15"
            target="_blank"
            rel="noopener noreferrer"
          >
            En savoir plus
          </a>
        </p>

        <div className='rating-buttons'>
          <button className="like-button" onClick={this.handleLike}>
            Aimer ({this.state.likes})
          </button>
          <button className="dislike-button" onClick={this.handleDislike}>
            Ne pas aimer ({this.state.dislikes})
          </button>
        </div>

        {/* Affichage du total des évaluations */}
        <p>Total des évaluations : {this.state.totalRatings}</p>
      </div>
    );
  }
}

export default ContentRating;
