import React from 'react';
import './UNGoals.css';

const goals = [
  { number: 1, title: 'No Poverty', color: '#e5243b', icon: '👨‍👩‍👧‍👦' },
  { number: 2, title: 'Zero Hunger', color: '#dda63a', icon: '🍲' },
  { number: 3, title: 'Good Health and Well-being', color: '#4c9f38', icon: '💚' },
  { number: 4, title: 'Quality Education', color: '#c5192d', icon: '📘✏️' },
  { number: 5, title: 'Gender Equality', color: '#ff3a21', icon: '⚥' },
  { number: 6, title: 'Clean Water and Sanitation', color: '#26bde2', icon: '💧' },
  { number: 7, title: 'Affordable and Clean Energy', color: '#fcc30b', icon: '☀️' },
  { number: 8, title: 'Decent Work and Economic Growth', color: '#a21942', icon: '📈' },
  { number: 9, title: 'Industry, Innovation and Infrastructure', color: '#fd6925', icon: '🏗️' },
  { number: 10, title: 'Reduced Inequalities', color: '#dd1367', icon: '🔽' },
  { number: 11, title: 'Sustainable Cities and Communities', color: '#fd9d24', icon: '🏙️' },
  { number: 12, title: 'Responsible Consumption and Production', color: '#bf8b2e', icon: '♻️' },
  { number: 13, title: 'Climate Action', color: '#3f7e44', icon: '🌍' },
  { number: 16, title: 'Peace, Justice and Strong Institutions', color: '#00689d', icon: '🕊️' },
  { number: 17, title: 'Partnerships for the Goals', color: '#19486a', icon: '🔗' },
];

const UNGoals = () => {
  return (
    <div className="ungoals-container">
      <h1>Our Contribution To The UN Sustainable Development Goals</h1>
      <div className="grid">
        {goals.map((goal) => (
          <div className="goal-card" key={goal.number} style={{ borderTop: `6px solid ${goal.color}` }}>
            <div className="goal-icon" style={{ color: goal.color }}>{goal.icon}</div>
            <div className="goal-number">Goal {goal.number}</div>
            <div className="goal-title">{goal.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UNGoals;
