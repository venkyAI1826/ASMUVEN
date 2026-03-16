import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './TechnologyPage.css';
import Body from '../components/body/Body';
import technologyCards from '../data/technologyCards';

function TechnologyPage() {
  const { slug } = useParams();
  const technology = technologyCards.find((card) => card.slug === slug);
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);

  useEffect(() => {
    if (technology?.questions?.length) {
      setSelectedQuestionId(technology.questions[0].id);
      return;
    }

    setSelectedQuestionId(null);
  }, [technology]);

  if (!technology) {
    return (
      <Body className="body-container-fixed">
        <div className="technology-page container">
          <div className="technology-panel">
            <h1>Page not found</h1>
            <p>The requested technology page does not exist.</p>
            <Link to="/" className="technology-link">Back to main page</Link>
          </div>
        </div>
      </Body>
    );
  }

  const selectedQuestion = technology.questions?.find(
    (question) => question.id === selectedQuestionId
  );

  if (technology.questions?.length) {
    return (
      <Body className="body-container-fixed">
        <div className="technology-page container">
          <div className="technology-layout">
            <aside className="technology-sidebar">
              <span className="technology-label">{technology.title}</span>
              <h1>{technology.title} Questions</h1>
              <div className="technology-question-list">
                {technology.questions.map((question) => (
                  <button
                    key={question.id}
                    type="button"
                    className={`technology-question-button${
                      selectedQuestionId === question.id ? ' is-active' : ''
                    }`}
                    onClick={() => setSelectedQuestionId(question.id)}
                  >
                    <span className="technology-question-number">{question.id}</span>
                    <span className="technology-question-text">{question.question}</span>
                  </button>
                ))}
              </div>
            </aside>

            <section className="technology-content">
              <div className="technology-panel technology-panel-full">
                <h2>{selectedQuestion?.question}</h2>
                <p>{selectedQuestion?.answer}</p>
                {selectedQuestion?.code ? (
                  <pre className="technology-code-block">
                    <code>{selectedQuestion.code}</code>
                  </pre>
                ) : null}
                <div className="technology-content-footer">
                  <Link to="/" className="technology-link technology-link-small">Back to main page</Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </Body>
    );
  }

  return (
    <Body className="body-container-fixed">
      <div className="technology-page container">
        <div className="technology-panel">
          <span className="technology-label">Technology</span>
          <h1>{technology.title}</h1>
          <p>{technology.description}</p>
          <Link to="/" className="technology-link">Back to main page</Link>
        </div>
      </div>
    </Body>
  );
}

export default TechnologyPage;
