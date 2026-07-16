import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Terminal, Clock, HelpCircle, Shield, ArrowRight } from 'lucide-react';
import '../styles/AvailableExams.css';

const AvailableExams = () => {
  const navigate = useNavigate();

  const exams = [
    {
      id: "java",
      title: "Java Fundamentals Assessment",
      subject: "Java Programming",
      duration: "30 Minutes",
      questions: 20,
      difficulty: "Adaptive",
      icon: Code2,
      themeClass: "java-theme"
    },
    {
      id: "python",
      title: "Python Fundamentals Assessment",
      subject: "Python Programming",
      duration: "30 Minutes",
      questions: 20,
      difficulty: "Adaptive",
      icon: Terminal,
      themeClass: "python-theme"
    }
  ];

  return (
    <div className="exams-container">
      {/* Header Section */}
      <header className="exams-header">
        <div className="header-left">
          <h1 className="header-title">Available Exams</h1>
          <p className="header-subtitle">Choose an exam and begin your assessment.</p>
        </div>
        <div className="header-badge">
          <span className="badge-pulse"></span>
          {exams.length} Exams Available
        </div>
      </header>

      {/* Exam Cards Grid */}
      <div className="exams-grid">
        {exams.map((exam) => {
          const IconComponent = exam.icon;
          return (
            <div key={exam.id} className={`exam-card ${exam.themeClass}`}>
              {/* Card Header */}
              <div className="card-header">
                <div className="icon-wrapper">
                  <IconComponent className="subject-icon" size={24} />
                </div>
                <div className="status-container">
                  <span className="difficulty-badge">{exam.difficulty}</span>
                  <span className="status-badge">Available</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="card-body">
                <span className="subject-tag">{exam.subject}</span>
                <h3 className="exam-card-title">{exam.title}</h3>
                <p className="exam-description">
                  Evaluate your foundational knowledge, logic structures, and syntax control through this AI-driven assessment.
                </p>
              </div>

              {/* Metadata Meta Row */}
              <div className="card-meta">
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{exam.duration}</span>
                </div>
                <div className="meta-item">
                  <HelpCircle size={16} />
                  <span>{exam.questions} Questions</span>
                </div>
              </div>

              {/* Action Button */}
<button 
  className="start-exam-btn"
  onClick={() => navigate(`/exam/${exam.id}`)}
>
                <span>Start Exam</span>
                <ArrowRight size={18} className="btn-arrow" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailableExams;