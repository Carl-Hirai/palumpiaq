import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Star, Heart, Leaf, Fish, Award, Users, MessageSquare, LogOut } from 'lucide-react';

const PaLumPiaWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: '', email: '', role: '', age: '', gender: '',
    appearance: '', taste: '', texture: '', smell: '', price: '',
    rating: '', feedback: '', purchaseIntent: ''
  });
  const [feedbacks, setFeedbacks] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Background music simulation
  useEffect(() => {
    console.log('🎵 Lofi music playing...');
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ingredients.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const ingredients = [
    {
      icon: '🥭',
      name: 'Papaya',
      scientific: 'Carica papaya',
      description: 'Rich in vitamins A, C, E, and antioxidants like papain and lycopene',
      benefits: ['Immune support', 'Digestive health', 'Anti-inflammatory'],
      research: 'Koul et al. (2022), Kong et al. (2021)'
    },
    {
      icon: '🌿',
      name: 'Malunggay',
      scientific: 'Moringa oleifera',
      description: '27% protein with all essential amino acids, calcium, iron, and vitamins',
      benefits: ['Bone strength', 'Prevents anemia', 'Antioxidant power'],
      research: 'Islam et al. (2021), Peñalver et al. (2022)'
    },
    {
      icon: '🐟',
      name: 'Tuna',
      scientific: 'Thunnus thynnus',
      description: 'Lean protein rich in omega-3 fatty acids, selenium, and vitamins B12 & D',
      benefits: ['Heart health', 'Brain function', 'Energy production'],
      research: 'Chamorro et al. (2024), Office of Dietary Supplements (2025)'
    }
  ];

  const teamMembers = [
    { name: 'Carl C. Diyan', role: 'Project Lead & Researcher', avatar: '👨' },
    { name: 'Liam Andrei Revilla', role: 'Product Developer', avatar: '👨' },
    { name: 'Jeremiah Icasiano', role: 'Market Research Analyst', avatar: '👨' },
    { name: 'Len Pontilliano', role: 'Quality Assurance', avatar: '👨' },
    { name: 'Clarck Justin Recaña', role: 'Documentation Specialist', avatar: '👨' },
    { name: 'Kyle B. Tan', role: 'Creative & Marketing Lead', avatar: '👨' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    setFeedbacks([newFeedback, ...feedbacks]);
    setShowSuccess(true);
    setTimeout(() => {
      setCurrentPage('thankyou');
      setShowSuccess(false);
    }, 2000);
    setFormData({
      name: '', email: '', role: '', age: '', gender: '',
      appearance: '', taste: '', texture: '', smell: '', price: '',
      rating: '', feedback: '', purchaseIntent: ''
    });
  };

  const Navigation = () => (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <span className="brand-name">PaLumPia</span>
        </div>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li><a href="#" onClick={() => { setCurrentPage('home'); setMenuOpen(false); }}>Home</a></li>
          <li><a href="#" onClick={() => { setCurrentPage('about'); setMenuOpen(false); }}>About</a></li>
          <li><a href="#" onClick={() => { setCurrentPage('benefits'); setMenuOpen(false); }}>Benefits</a></li>
          <li><a href="#" onClick={() => { setCurrentPage('team'); setMenuOpen(false); }}>Team</a></li>
          <li><a href="#" onClick={() => { setCurrentPage('feedback'); setMenuOpen(false); }}>Feedback</a></li>
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <h3>PaLumPia</h3>
          <p>Papaya Malunggay Lumpia with Tuna</p>
          <p>A Product Proposal by Group 4</p>
          <p>Grade 12 - ABM | Prenza National High School</p>
          <div style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>
            <p>Research Adviser: Ma'am Glenda Reyes</p>
            <p>Practical Research 2: Ma'am Thelma V. Villaflores</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 PaLumPia. All rights reserved.</p>
        <button onClick={() => setCurrentPage('logout')} className="logout-link">
          <LogOut size={16} /> Exit Website
        </button>
      </div>
    </footer>
  );

  const HomePage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <div className="school-badge">Prenza National High School</div>
          <div className="school-badge">Grade 12 - ABM | Group 4</div>
          <h1 className="hero-title">PaLumPia</h1>
          <p className="hero-subtitle">Papaya Malunggay Lumpia with Tuna</p>
          <p className="hero-description">
            A fortified Filipino snack combining the natural sweetness of <strong>papaya</strong>, 
            the incredible nutrients of <strong>malunggay</strong>, and protein-rich <strong>tuna</strong> 
            in a crispy lumpia wrapper. Health meets tradition in every delicious bite.
          </p>
          <button onClick={() => setCurrentPage('about')} className="cta-button">
            Discover More <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Why Choose PaLumPia?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <Leaf size={48} className="feature-icon" />
            <h3>Nutrient-Rich</h3>
            <p>Packed with vitamins A, C, calcium, iron, and complete protein from papaya, malunggay, and tuna.</p>
          </div>
          <div className="feature-card">
            <Award size={48} className="feature-icon" />
            <h3>High Protein</h3>
            <p>Tuna provides lean protein essential for muscle growth and sustained energy throughout your day.</p>
          </div>
          <div className="feature-card">
            <Heart size={48} className="feature-icon" />
            <h3>Heart Healthy</h3>
            <p>Omega-3 fatty acids support cardiovascular health and reduce inflammation naturally.</p>
          </div>
          <div className="feature-card">
            <Star size={48} className="feature-icon" />
            <h3>Filipino Pride</h3>
            <p>A modern twist on a classic Filipino favorite, celebrating our culinary heritage.</p>
          </div>
        </div>
      </section>

      <section className="ingredients-carousel">
        <h2 className="section-title">Nutritional Powerhouses</h2>
        <div className="carousel-container">
          <div className="ingredient-card active">
            <div className="ingredient-icon">{ingredients[currentSlide].icon}</div>
            <h3>{ingredients[currentSlide].name}</h3>
            <p className="scientific-name">{ingredients[currentSlide].scientific}</p>
            <p className="ingredient-description">{ingredients[currentSlide].description}</p>
            <div className="benefits-list">
              <h4>Key Benefits:</h4>
              <ul>
                {ingredients[currentSlide].benefits.map((benefit, idx) => (
                  <li key={idx}>✓ {benefit}</li>
                ))}
              </ul>
            </div>
            <p className="research-citation">{ingredients[currentSlide].research}</p>
          </div>
          <div className="carousel-dots">
            {ingredients.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">About PaLumPia</h1>
          <p className="hero-subtitle">Our Story, Mission, and Innovation</p>
        </div>
      </section>

      <section className="container section-padding">
        <div className="content-box">
          <h2 className="section-title">What is PaLumPia?</h2>
          <p className="justified-text">
            <strong>PaLumPia</strong> is a revolutionary Filipino snack that combines the best of nutrition and tradition. 
            Our product is a fortified lumpia enriched with <strong>papaya (Carica papaya)</strong>, 
            <strong> malunggay leaves (Moringa oleifera)</strong>, and <strong>tuna</strong> — three powerful 
            ingredients that transform a beloved Filipino classic into a health-promoting superfood.
          </p>
          <p className="justified-text">
            Created by <strong>Group 4</strong> from Grade 12-ABM at Prenza National High School, PaLumPia 
            represents our commitment to innovation, health, and Filipino culinary heritage. We saw the opportunity 
            to improve traditional lumpia recipes while preserving their cultural and traditional value.
          </p>
        </div>

        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To provide Filipinos with a healthier snack alternative that celebrates local ingredients while 
            promoting wellness and nutrition in every bite.</p>
          </div>
          <div className="mission-card">
            <div className="card-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>To revolutionize Filipino snacking by making nutritious food the norm, not the exception.</p>
          </div>
        </div>

        <div className="content-box problem-section">
          <h2 className="section-title">The Problem We're Solving</h2>
          <p className="justified-text">
            While lumpia is one of the most beloved Filipino snacks, most traditional varieties are deep-fried 
            and high in calories, making them less suitable for health-conscious consumers and frequent consumption.
          </p>
          <p className="justified-text">
            According to the <strong>National Nutrition Council (NNC)</strong>, many Filipinos prefer healthier 
            meal options, yet affordable and nutritious snacks remain limited. PaLumPia addresses this gap by 
            creating a fortified version that maintains familiar taste while offering superior nutritional benefits.
          </p>
        </div>
      </section>
    </div>
  );

  const BenefitsPage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Health Benefits</h1>
          <p className="hero-subtitle">Nutrition Science Behind Every Bite</p>
        </div>
      </section>

      <section className="container section-padding">
        <h2 className="section-title">Key Health Benefits</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">💪</div>
            <h3>Boosts Immunity</h3>
            <p>Malunggay is rich in antioxidants and vitamin C, while papaya provides additional immune-supporting vitamins.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🫀</div>
            <h3>Supports Heart Health</h3>
            <p>Tuna provides omega-3 fatty acids that reduce inflammation and lower triglycerides.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🦴</div>
            <h3>Strengthens Bones</h3>
            <p>Malunggay is an excellent source of calcium and iron essential for bone density and strength.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🧠</div>
            <h3>Enhances Brain Function</h3>
            <p>Omega-3 fatty acids support brain development, memory, and cognitive function.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">✨</div>
            <h3>Promotes Glowing Skin</h3>
            <p>Rich in vitamins A and C, promoting healthy, radiant skin from within.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🌿</div>
            <h3>Aids Digestion</h3>
            <p>Papaya contains papain enzyme which aids protein digestion and reduces bloating.</p>
          </div>
        </div>

        <div className="comparison-section">
          <h2 className="section-title">PaLumPia vs Traditional Lumpia</h2>
          <div className="comparison-table">
            <div className="comparison-row header">
              <div>Feature</div>
              <div>PaLumPia</div>
              <div>Traditional</div>
            </div>
            <div className="comparison-row">
              <div>Protein Content</div>
              <div className="advantage">✓ High</div>
              <div>Moderate</div>
            </div>
            <div className="comparison-row">
              <div>Vitamins & Minerals</div>
              <div className="advantage">✓ Fortified</div>
              <div>Basic</div>
            </div>
            <div className="comparison-row">
              <div>Omega-3 Fatty Acids</div>
              <div className="advantage">✓ Present</div>
              <div>Absent</div>
            </div>
            <div className="comparison-row">
              <div>Fiber Content</div>
              <div className="advantage">✓ High</div>
              <div>Low</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const TeamPage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Meet Our Team</h1>
          <p className="hero-subtitle">The Minds Behind PaLumPia</p>
          <div className="school-badge">Grade 12 - ABM | Prenza National High School</div>
        </div>
      </section>

      <section className="container section-padding">
        <h2 className="section-title">Research Adviser</h2>
        <div className="adviser-card">
          <div className="member-avatar">👩‍🏫</div>
          <h3>Mrs. Glenda Reyes</h3>
          <p className="member-role">Research Adviser & Mentor</p>
          <p>Our dedicated research adviser who guided us through every step of the PaLumPia development process.</p>
        </div>

        <h2 className="section-title">Group 4 Members</h2>
        <div className="team-grid">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="team-member-card">
              <div className="member-avatar">{member.avatar}</div>
              <h3>{member.name}</h3>
              <p className="member-role">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="mission-statement">
          <h2>Our Collective Mission</h2>
          <p>
            As Group 4, we believe in the power of innovation to transform tradition. Through PaLumPia, 
            we're proving that Filipino snacks can be both delicious and nutritious, affordable and 
            health-promoting, familiar and forward-thinking.
          </p>
        </div>
      </section>
    </div>
  );

  const FeedbackPage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Share Your Feedback</h1>
          <p className="hero-subtitle">Help Us Improve PaLumPia</p>
        </div>
      </section>

      <section className="container section-padding">
        <div className="feedback-note">
          <p><strong>Note:</strong> This feedback form is part of our research study at Prenza National High School. 
          All responses are confidential and will be used solely for academic and product development purposes.</p>
        </div>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Role *</label>
              <select 
                required 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="">Select role</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input 
                type="number" 
                required 
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
              />
            </div>
          </div>

          <h3 className="form-section-title">Product Evaluation</h3>
          
          <div className="rating-section">
            <label>Overall Rating *</label>
            <div className="star-rating">
              {[5,4,3,2,1].map(star => (
                <label key={star}>
                  <input 
                    type="radio" 
                    name="rating" 
                    value={star} 
                    required
                    onChange={(e) => setFormData({...formData, rating: e.target.value})}
                  />
                  <span>{'⭐'.repeat(star)}</span>
                </label>
              ))}
            </div>
          </div>

          {['appearance', 'taste', 'texture', 'smell', 'price'].map(attr => (
            <div key={attr} className="form-group">
              <label>{attr.charAt(0).toUpperCase() + attr.slice(1)} *</label>
              <select 
                required
                onChange={(e) => setFormData({...formData, [attr]: e.target.value})}
              >
                <option value="">Select rating</option>
                <option value="5">Excellent</option>
                <option value="4">Very Good</option>
                <option value="3">Good</option>
                <option value="2">Fair</option>
                <option value="1">Poor</option>
              </select>
            </div>
          ))}

          <div className="form-group">
            <label>Additional Comments *</label>
            <textarea 
              required 
              rows="5"
              value={formData.feedback}
              onChange={(e) => setFormData({...formData, feedback: e.target.value})}
            />
          </div>

          <button type="submit" className="submit-btn">Submit Feedback</button>
        </form>

        {showSuccess && (
          <div className="success-toast">
            <Star size={24} />
            <span>Thank you for your feedback!</span>
          </div>
        )}

        {feedbacks.length > 0 && (
          <div className="feedback-display">
            <h2 className="section-title">Recent Feedback</h2>
            <div className="feedback-grid">
              {feedbacks.slice(0, 6).map(fb => (
                <div key={fb.id} className="feedback-card">
                  <div className="feedback-header">
                    <strong>{fb.name}</strong>
                    <span className="feedback-rating">{'⭐'.repeat(parseInt(fb.rating))}</span>
                  </div>
                  <p className="feedback-role">{fb.role}</p>
                  <p className="feedback-text">{fb.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );

  const ThankYouPage = () => (
    <div className="page-content">
      <section className="thankyou-section">
        <div className="thankyou-card">
          <div className="success-icon">🎉</div>
          <h1>Thank You!</h1>
          <p>Your feedback has been successfully submitted. We truly appreciate you taking the time to share your thoughts about PaLumPia.</p>
          <button onClick={() => setCurrentPage('home')} className="cta-button">
            Return Home
          </button>
        </div>
      </section>
    </div>
  );

  const LogoutPage = () => (
    <div className="page-content">
      <section className="logout-section">
        <div className="logout-card">
          <div className="goodbye-icon">👋</div>
          <h1>Thank You for Visiting!</h1>
          <p>We appreciate you taking the time to learn about <strong>PaLumPia</strong> — our innovative Filipino snack that combines nutrition, tradition, and delicious flavor.</p>
          <div className="team-signature">
            <p>With gratitude,</p>
            <p className="team-name">Group 4</p>
            <p>Grade 12 - ABM | Prenza National High School</p>
          </div>
          <button onClick={() => setCurrentPage('home')} className="cta-button">
            Return to Website
          </button>
        </div>
      </section>
    </div>
  );

  return (
    <div className="palumpia-website">
      <Navigation />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'benefits' && <BenefitsPage />}
      {currentPage === 'team' && <TeamPage />}
      {currentPage === 'feedback' && <FeedbackPage />}
      {currentPage === 'thankyou' && <ThankYouPage />}
      {currentPage === 'logout' && <LogoutPage />}
      
      <Footer />

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .palumpia-website {
          font-family: 'Poppins', -apple-system, sans-serif;
          background: linear-gradient(135deg, #fef3c7 0%, #dcfce7 25%, #d1fae5 50%, #a7f3d0 75%, #6ee7b7 100%);
          background-size: 400% 400%;
          animation: gradientShift 20s ease infinite;
          min-height: 100vh;
          color: #1e3a1e;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        /* Navigation */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          padding: 1rem 2rem;
          border-bottom: 2px solid rgba(22, 163, 74, 0.1);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand-name {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 1.8rem;
          background: linear-gradient(135deg, #16a34a, #22c55e, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav-menu {
          display: flex;
          gap: 2rem;
          list-style: none;
          align-items: center;
        }

        .nav-menu a {
          color: #16a34a;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-menu a:hover {
          color: #22c55e;
          transform: translateY(-2px);
        }

        .hamburger {
          display: none;
          background: none;
          border: none;
          color: #16a34a;
          cursor: pointer;
        }

        /* Hero Section */
        .hero {
          text-align: center;
          padding: 6rem 2rem 4rem;
          max-width: 1200px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .school-badge {
          display: inline-block;
          background: rgba(22, 163, 74, 0.1);
          color: #16a34a;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.95rem;
          margin: 0.25rem;
          border: 2px solid rgba(22, 163, 74, 0.2);
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 8vw, 5rem);
          font-weight: 900;
          margin: 1.5rem 0 1rem;
          background: linear-gradient(135deg, #16a34a, #22c55e, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -2px;
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.6rem);
          font-weight: 700;
          color: #16a34a;
          margin-bottom: 1.5rem;
          font-style: italic;
        }

        .hero-description {
          font-size: 1.15rem;
          color: #16a34a;
          max-width: 800px;
          margin: 0 auto 2rem;
          line-height: 1.8;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          padding: 1rem 2.5rem;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.3);
          transition: all 0.3s ease;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.4);
        }

        /* Sections */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .section-padding {
          padding: 4rem 2rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 6vw, 3.5rem);
          font-weight: 900;
          text-align: center;
          margin-bottom: 3rem;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Features Grid */
        .features-section {
          padding: 4rem 2rem;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.9);
          padding: 2rem;
          border-radius: 20px;
          border: 2px solid rgba(22, 163, 74, 0.15);
          transition: all 0.3s ease;
          text-align: center;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          border-color: rgba(22, 163, 74, 0.3);
        }

        .feature-icon {
          color: #16a34a;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          font-weight: 800;
          color: #16a34a;
          margin-bottom: 1rem;
        }

        .feature-card p {
          color: #16a34a;
          line-height: 1.7;
        }

        /* Ingredients Carousel */
        .ingredients-carousel {
          padding: 4rem 2rem;
        }

        .carousel-container {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .ingredient-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 3rem;
          border-radius: 25px;
          border: 2px solid rgba(22, 163, 74, 0.2);
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          text-align: center;
          animation: fadeInUp 0.5s ease;
        }

        .ingredient-icon {
          font-size: 5rem;
          margin-bottom: 1rem;
        }

        .ingredient-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          color: #16a34a;
          margin-bottom: 0.5rem;
        }

        .scientific-name {
          font-style: italic;
          color: #22c55e;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
        }

        .ingredient-description {
          color: #16a34a;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
        }

        .benefits-list h4 {
          color: #16a34a;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .benefits-list ul {
          list-style: none;
          text-align: left;
          max-width: 500px;
          margin: 0 auto 1.5rem;
        }

        .benefits-list li {
          padding: 0.5rem 0;
          color: #16a34a;
        }

        .research-citation {
          font-size: 0.9rem;
          color: #22c55e;
          font-style: italic;
          margin-top: 1rem;
        }

        .carousel-dots {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2rem;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(22, 163, 74, 0.3);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: #16a34a;
          width: 30px;
          border-radius: 6px;
        }

        /* Content Boxes */
        .content-box {
          background: rgba(255, 255, 255, 0.9);
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
          border: 2px solid rgba(22, 163, 74, 0.15);
          margin-bottom: 3rem;
        }

        .justified-text {
          text-align: justify;
          line-height: 1.8;
          color: #16a34a;
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
        }
        
        /* Mission Vision */
        .mission-vision-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin: 3rem 0;
        }

        .mission-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
          border: 2px solid rgba(22, 163, 74, 0.15);
          transition: all 0.3s ease;
        }

        .mission-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.25);
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .mission-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #16a34a;
          margin-bottom: 1rem;
        }

        .mission-card p {
          color: #16a34a;
          line-height: 1.8;
        }

        /* Benefits Page */
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto 4rem;
        }

        .benefit-card {
          background: rgba(255, 255, 255, 0.9);
          padding: 2rem;
          border-radius: 15px;
          border-left: 5px solid #16a34a;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
          transition: all 0.3s ease;
        }

        .benefit-card:hover {
          transform: translateX(5px);
          border-left-color: #22c55e;
        }

        .benefit-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .benefit-card h3 {
          color: #16a34a;
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .benefit-card p {
          color: #16a34a;
          line-height: 1.7;
        }

        /* Comparison Table */
        .comparison-section {
          margin-top: 4rem;
        }

        .comparison-table {
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
        }

        .comparison-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
          padding: 1.25rem;
          border-bottom: 1px solid rgba(22, 163, 74, 0.1);
        }

        .comparison-row.header {
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          font-weight: 700;
        }

        .comparison-row div {
          text-align: center;
        }

        .advantage {
          color: #16a34a;
          font-weight: 700;
        }

        /* Team Page */
        .adviser-card {
          max-width: 600px;
          margin: 0 auto 4rem;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          padding: 2.5rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.3);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .team-member-card {
          background: rgba(255, 255, 255, 0.9);
          padding: 2.5rem;
          border-radius: 20px;
          border: 2px solid rgba(22, 163, 74, 0.15);
          text-align: center;
          transition: all 0.3s ease;
        }

        .team-member-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          border-color: rgba(22, 163, 74, 0.3);
        }

        .member-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3.5rem;
          margin: 0 auto 1.5rem;
          border: 4px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 8px 20px rgba(22, 163, 74, 0.3);
        }

        .team-member-card h3, .adviser-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 800;
          color: #16a34a;
          margin-bottom: 0.5rem;
        }

        .adviser-card h3 {
          color: white;
        }

        .member-role {
          font-size: 1.05rem;
          font-weight: 600;
          color: #22c55e;
          margin-bottom: 1rem;
        }

        .adviser-card .member-role {
          color: white;
          opacity: 0.95;
        }

        .mission-statement {
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          padding: 3rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.3);
        }

        .mission-statement h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }

        .mission-statement p {
          font-size: 1.2rem;
          line-height: 1.8;
          opacity: 0.95;
        }

        /* Feedback Page */
        .feedback-note {
          background: rgba(22, 163, 74, 0.1);
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          border-left: 4px solid #16a34a;
        }

        .feedback-form {
          background: rgba(255, 255, 255, 0.95);
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          border: 2px solid rgba(22, 163, 74, 0.15);
          max-width: 800px;
          margin: 0 auto;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          color: #16a34a;
          font-weight: 700;
          margin-bottom: 0.75rem;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 1rem;
          border: 2px solid rgba(22, 163, 74, 0.2);
          border-radius: 12px;
          font-family: 'Poppins', sans-serif;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #16a34a;
          box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
        }

        .form-section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #16a34a;
          margin: 2rem 0 1.5rem;
          text-align: center;
        }

        .rating-section {
          margin-bottom: 2rem;
        }

        .star-rating {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .star-rating label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          padding: 0.75rem;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .star-rating label:hover {
          background: rgba(22, 163, 74, 0.1);
        }

        .star-rating input[type="radio"] {
          width: auto;
          cursor: pointer;
          accent-color: #16a34a;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          padding: 1.25rem;
          border: none;
          border-radius: 50px;
          font-size: 1.15rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.3);
          margin-top: 1rem;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.4);
        }

        .success-toast {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #16a34a;
          color: white;
          padding: 2rem 3rem;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1.2rem;
          font-weight: 700;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.4);
          animation: scaleIn 0.3s ease;
          z-index: 1000;
        }

        @keyframes scaleIn {
          from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
          to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }

        .feedback-display {
          margin-top: 4rem;
        }

        .feedback-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .feedback-card {
          background: white;
          padding: 1.5rem;
          border-radius: 15px;
          border: 2px solid rgba(22, 163, 74, 0.1);
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.1);
        }

        .feedback-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .feedback-rating {
          font-size: 1.2rem;
        }

        .feedback-role {
          font-size: 0.9rem;
          color: #22c55e;
          margin-bottom: 1rem;
        }

        .feedback-text {
          color: #16a34a;
          line-height: 1.6;
          font-style: italic;
        }

        /* Thank You Page */
        .thankyou-section {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .thankyou-card {
          max-width: 700px;
          background: rgba(255, 255, 255, 0.95);
          padding: 4rem 3rem;
          border-radius: 25px;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          text-align: center;
          border: 2px solid rgba(22, 163, 74, 0.2);
          animation: scaleIn 0.6s ease;
        }

        .success-icon {
          font-size: 5rem;
          margin-bottom: 1.5rem;
          animation: bounce 1s ease infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .thankyou-card h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3.5rem;
          color: #16a34a;
          margin-bottom: 1rem;
          font-weight: 900;
        }

        .thankyou-card p {
          color: #16a34a;
          font-size: 1.15rem;
          line-height: 1.8;
          margin-bottom: 2rem;
        }

        /* Logout Page */
        .logout-section {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .logout-card {
          max-width: 700px;
          background: rgba(255, 255, 255, 0.95);
          padding: 4rem 3rem;
          border-radius: 25px;
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.2);
          text-align: center;
          border: 2px solid rgba(22, 163, 74, 0.2);
          animation: fadeInUp 0.8s ease;
        }

        .goodbye-icon {
          font-size: 6rem;
          margin-bottom: 1.5rem;
          animation: wave 2s ease-in-out infinite;
        }

        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(15deg); }
          75% { transform: rotate(-15deg); }
        }

        .logout-card h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          background: linear-gradient(135deg, #16a34a, #22c55e, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1.5rem;
          font-weight: 900;
        }

        .logout-card p {
          color: #16a34a;
          font-size: 1.15rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .team-signature {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 2px solid rgba(22, 163, 74, 0.2);
        }

        .team-signature p {
          color: #16a34a;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .team-name {
          font-size: 1.3rem;
          font-family: 'Playfair Display', serif;
          font-weight: 900;
        }

        /* Footer */
        .footer {
          background: #15803d;
          color: white;
          padding: 3rem 2rem 1.5rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto 2rem;
        }

        .footer-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .footer-info p {
          opacity: 0.9;
          margin-bottom: 0.5rem;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .logout-link {
          background: none;
          border: none;
          color: #fbbf24;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logout-link:hover {
          color: white;
          transform: translateX(-3px);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }

          .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background: rgba(255, 255, 255, 0.98);
            width: 100%;
            padding: 2rem 0;
            transition: 0.3s;
            box-shadow: 0 4px 16px rgba(22, 163, 74, 0.15);
          }

          .nav-menu.active {
            left: 0;
          }

          .comparison-row {
            grid-template-columns: 1fr;
            text-align: left;
          }

          .comparison-row.header {
            display: none;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }

        /* Smooth Page Transition */
        .page-content {
          animation: fadeInUp 0.5s ease;
        }
      `}</style>
    </div>
  );
};

export default PaLumPiaWebsite;