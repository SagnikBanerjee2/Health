import React, { useState } from 'react';
import { Clock, Activity, Zap, ArrowRight, RefreshCw, CheckCircle2, Lock, User, Utensils, Heart, AlertTriangle, Hourglass, Moon, Search } from 'lucide-react';
import './App.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Recommendation State
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  // Tab State
  const [activeTab, setActiveTab] = useState('recommendation'); // 'recommendation' | 'analyzer'

  // Analyzer State
  const [foodInput, setFoodInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    time: '08:00',
    foodPreference: 'High Protein',
    activity: '5k Run',
    mood: 'Energetic',
    goal: 'Muscle Gain',
    restrictions: 'None',
    timeAvailable: '15 mins',
    sleepQuality: 'Average'
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateRecommendation = () => {
    setLoading(true);
    setTimeout(() => {
      setRecommendation({
        title: "Personalized Power Meal",
        description: `Based on your ${formData.activity} and ${formData.mood} mood at ${formData.time}, with a goal of ${formData.goal}, we recommend a ${formData.foodPreference} focused meal. We optimized it for ${formData.timeAvailable} prep time, considering your ${formData.sleepQuality} sleep last night and ${formData.restrictions} restrictions.`,
        prepTime: formData.timeAvailable,
        type: formData.foodPreference,
        benefits: ["Tailored Macros", "Quick Prep", "Goal Aligned", "Sleep Optimized"]
      });
      setLoading(false);
    }, 1500);
  };

  const analyzeFood = () => {
    if(!foodInput) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalysisResult({
        name: foodInput,
        calories: Math.floor(Math.random() * 400) + 200,
        protein: Math.floor(Math.random() * 40) + 10 + "g",
        carbs: Math.floor(Math.random() * 60) + 15 + "g",
        fat: Math.floor(Math.random() * 30) + 5 + "g",
        score: Math.floor(Math.random() * 20) + 80 + "/100",
        verdict: "High micronutrient density. Fits perfectly with your current macro targets."
      });
      setAnalyzing(false);
    }, 1200);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="glass-panel login-panel">
          <div className="header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1>SyncPlate</h1>
            <p>Welcome Back</p>
          </div>
          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <User size={18} className="input-icon" />
              <input type="text" placeholder="Email or Username" required className="form-input" />
            </div>
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input type="password" placeholder="Password" required className="form-input" />
            </div>
            <button type="submit" className="action-btn" style={{ background: 'var(--accent)', color: 'var(--bg-color)', marginTop: '1rem' }}>
              Log In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Left Panel: Data Entry */}
      <div className="glass-panel" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="header">
          <h1>SyncPlate</h1>
          <p>Context-Aware Nutrition Engine</p>
        </div>

        <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Input Context
        </h3>

        <div className="context-form">
          <div className="form-group">
            <label><Clock size={16}/> Current Time</label>
            <input type="time" name="time" value={formData.time} onChange={handleInputChange} className="form-input" />
          </div>
          <div className="form-group">
            <label><Utensils size={16}/> Food Preference</label>
            <input type="text" name="foodPreference" placeholder="e.g. High Protein, Vegan" value={formData.foodPreference} onChange={handleInputChange} className="form-input" />
          </div>
          <div className="form-group">
            <label><Activity size={16}/> Recent Activity</label>
            <input type="text" name="activity" placeholder="e.g. 5k Run, Desk Work" value={formData.activity} onChange={handleInputChange} className="form-input" />
          </div>
          <div className="form-group">
            <label><Heart size={16}/> Current Mood</label>
            <select name="mood" value={formData.mood} onChange={handleInputChange} className="form-input">
              <option value="Energetic">Energetic</option>
              <option value="Stressed">Stressed</option>
              <option value="Fatigued">Fatigued</option>
              <option value="Calm">Calm</option>
            </select>
          </div>
          <div className="form-group">
            <label><Zap size={16}/> Target Goal</label>
            <select name="goal" value={formData.goal} onChange={handleInputChange} className="form-input">
              <option value="Muscle Gain">Muscle Gain</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Energy Boost">Energy Boost</option>
            </select>
          </div>
          <div className="form-group">
            <label><AlertTriangle size={16}/> Dietary Restrictions</label>
            <input type="text" name="restrictions" placeholder="e.g. None, Gluten-Free, Nut Allergy" value={formData.restrictions} onChange={handleInputChange} className="form-input" />
          </div>
          <div className="form-group">
            <label><Hourglass size={16}/> Time Available to Cook</label>
            <select name="timeAvailable" value={formData.timeAvailable} onChange={handleInputChange} className="form-input">
              <option value="5 mins">5 mins (No Cook)</option>
              <option value="15 mins">15 mins (Quick)</option>
              <option value="30 mins">30 mins (Standard)</option>
              <option value="60 mins">60 mins+ (Chef Mode)</option>
            </select>
          </div>
          <div className="form-group">
            <label><Moon size={16}/> Last Night's Sleep Quality</label>
            <select name="sleepQuality" value={formData.sleepQuality} onChange={handleInputChange} className="form-input">
              <option value="Great">Great (8h+)</option>
              <option value="Average">Average (6-7h)</option>
              <option value="Poor">Poor (under 6h)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Right Panel: Smart Recommendation Engine & Analyzer */}
      <div className="glass-panel ai-engine" style={{ alignSelf: 'flex-start' }}>
        <div className="engine-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="pulse-dot"></div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Neural Nutrition Core</h2>
          </div>

          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
             <button 
               onClick={() => setActiveTab('recommendation')}
               style={{ background: activeTab === 'recommendation' ? 'var(--accent)' : 'transparent', color: activeTab === 'recommendation' ? '#000' : 'var(--text-secondary)', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', fontSize: '0.85rem' }}
             >
               Context Engine
             </button>
             <button 
               onClick={() => setActiveTab('analyzer')}
               style={{ background: activeTab === 'analyzer' ? 'var(--accent)' : 'transparent', color: activeTab === 'analyzer' ? '#000' : 'var(--text-secondary)', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', fontSize: '0.85rem' }}
             >
               Food Analyzer
             </button>
          </div>
        </div>

        {activeTab === 'recommendation' ? (
          <>
            {!recommendation && !loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70%', minHeight: '350px', textAlign: 'center', gap: '1.5rem' }}>
                <Zap size={64} color="var(--text-secondary)" strokeWidth={1} style={{ opacity: 0.5 }} />
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Awaiting Contextual Input</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Fill out your current state on the left to generate a personalized meal.</p>
                </div>
                <button className="action-btn" onClick={generateRecommendation} style={{ marginTop: '1rem', width: 'auto' }}>
                  <Zap size={18} />
                  Generate Smart Recommendation
                </button>
              </div>
            ) : loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70%', minHeight: '350px', textAlign: 'center', gap: '1.5rem' }}>
                <RefreshCw size={48} color="var(--accent)" style={{ animation: 'spin 1s linear infinite' }} />
                <h3 style={{ fontSize: '1.2rem' }}>Processing Contextual Vectors...</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Synthesizing your custom input data across 8 health parameters...</p>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
              </div>
            ) : (
              <div className="recommendation-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h2 className="rec-title">{recommendation.title}</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 600 }}>
                    <Clock size={14} />
                    {recommendation.prepTime} Prep
                  </div>
                </div>
                
                <p className="rec-desc">{recommendation.description}</p>
                
                <div className="tag-list">
                  <span className="tag" style={{ border: '1px solid rgba(255, 255, 255, 0.2)', color: 'var(--text-primary)' }}>
                    {recommendation.type}
                  </span>
                  {recommendation.benefits.map((b, i) => (
                    <span key={i} className="tag">
                      <CheckCircle2 size={14} />
                      {b}
                    </span>
                  ))}
                </div>

                <button className="action-btn" style={{ background: 'var(--accent)', color: 'var(--bg-color)' }}>
                  Let's Make It
                  <ArrowRight size={18} />
                </button>
                <button className="action-btn" onClick={() => setRecommendation(null)} style={{ background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--panel-border)', marginTop: '1rem' }}>
                  Reset Dashboard
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="analyzer-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
             <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>Instant Macro & Health Analyzer</h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Type any meal or ingredient to get an instant breakdown of its nutritional value.</p>
             
             <div className="input-group">
               <Search size={18} className="input-icon" />
               <input 
                 type="text" 
                 placeholder="e.g., Grilled Salmon with Quinoa" 
                 value={foodInput}
                 onChange={(e) => setFoodInput(e.target.value)}
                 className="form-input" 
               />
             </div>
             
             <button className="action-btn" onClick={analyzeFood} disabled={analyzing} style={{ background: 'var(--accent)', color: 'var(--bg-color)' }}>
               {analyzing ? <RefreshCw style={{ animation: 'spin 1s linear infinite' }} size={18} /> : <Zap size={18} />}
               {analyzing ? 'Analyzing...' : 'Analyze Nutrition'}
             </button>

             {analysisResult && !analyzing && (
               <div className="recommendation-card" style={{ marginTop: '1rem' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>{analysisResult.name}</h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                     <div className="metric-card" style={{ background: 'rgba(0,0,0,0.2)' }}>
                       <span className="metric-label">Est. Calories</span>
                       <span className="metric-value">{analysisResult.calories} kcal</span>
                     </div>
                     <div className="metric-card" style={{ background: 'rgba(0,0,0,0.2)' }}>
                       <span className="metric-label">Health Score</span>
                       <span className="metric-value" style={{ color: 'var(--success)' }}>{analysisResult.score}</span>
                     </div>
                     <div className="metric-card" style={{ background: 'rgba(0,0,0,0.2)' }}>
                       <span className="metric-label">Protein</span>
                       <span className="metric-value">{analysisResult.protein}</span>
                     </div>
                     <div className="metric-card" style={{ background: 'rgba(0,0,0,0.2)' }}>
                       <span className="metric-label">Carbs</span>
                       <span className="metric-value">{analysisResult.carbs}</span>
                     </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1.05rem' }}>
                    <strong>AI Verdict:</strong> {analysisResult.verdict}
                  </p>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
}
