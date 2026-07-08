import  { useState } from 'react';
import axios from 'axios';
import { Heart, Activity, User, ShieldAlert, CheckCircle, RefreshCw, AlertTriangle } from 'lucide-react';
import styles from './App.module.css';

function App() {
  const initialFormState = {
    BMI: 24.5,
    PhysicalHealth: 0,
    MentalHealth: 2,
    SleepTime: 7,
    Smoking: 'No',
    AlcoholDrinking: 'No',
    Stroke: 'No',
    DiffWalking: 'No',
    Sex: 'Male',
    AgeCategory: '55-59',
    Race: 'White',
    Diabetic: 'No',
    PhysicalActivity: 'Yes',
    GenHealth: 'Very good',
    Asthma: 'No',
    KidneyDisease: 'No',
    SkinCancer: 'No'
  };

  const [formData, setFormData] = useState(initialFormState);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsedValue = ['BMI', 'PhysicalHealth', 'MentalHealth', 'SleepTime'].includes(name)
      ? parseFloat(value) || 0
      : value;
    
    setFormData({ ...formData, [name]: parsedValue });
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setPrediction(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await axios.post('https://heart-disease-detector-production-5c06.up.railway.app/predict', formData);
      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not connect to prediction server. Ensure FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logoArea}>
            <div className={styles.iconWrapper}>
              <Heart className={`h-6 w-6 ${styles.pulse}`} style={{ width: '24px', height: '24px' }} />
            </div>
            <div>
              <h1 className={styles.titleMain}>CardioInference Engine</h1>
              <p className={styles.titleSub}>CDC 2020 ML Diagnostics Pipeline</p>
            </div>
          </div>
          <span className={styles.statusBadge}>Status: Active</span>
        </div>
      </header>

      <main className={styles.mainContent}>
        <div>
          <form onSubmit={handleSubmit} className={styles.formCard}>
            
            {/* Demographics */}
            <div>
              <h3 className={styles.sectionTitle}>
                <User style={{ width: '16px', height: '16px' }} /> 1. Demographics & Baseline Info
              </h3>
              <div className={styles.grid3Col}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Sex</label>
                  <select name="Sex" value={formData.Sex} onChange={handleChange} className={styles.selectField}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Age Bracket</label>
                  <select name="AgeCategory" value={formData.AgeCategory} onChange={handleChange} className={styles.selectField}>
                    {['18-24','25-29','30-34','35-39','40-44','45-49','55-59','60-64','65-69','70-74','75-79','80 or older'].map(age => (
                      <option key={age} value={age}>{age}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Race/Ethnicity</label>
                  <select name="Race" value={formData.Race} onChange={handleChange} className={styles.selectField}>
                    {['White', 'Black', 'Asian', 'American Indian/Alaskan Native', 'Hispanic', 'Other'].map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <hr className={styles.divider} />

            {/* Metrics */}
            <div>
              <h3 className={styles.sectionTitle}>
                <Activity style={{ width: '16px', height: '16px' }} /> 2. Quantitative Health Metrics
              </h3>
              <div className={styles.grid4Col}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>BMI Index</label>
                  <input type="number" step="0.1" name="BMI" value={formData.BMI} onChange={handleChange} className={styles.inputField} />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Phys. Bad Days/Mo</label>
                  <input type="number" name="PhysicalHealth" min="0" max="30" value={formData.PhysicalHealth} onChange={handleChange} className={styles.inputField} />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Ment. Bad Days/Mo</label>
                  <input type="number" name="MentalHealth" min="0" max="30" value={formData.MentalHealth} onChange={handleChange} className={styles.inputField} />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Sleep (Hrs/Day)</label>
                  <input type="number" name="SleepTime" min="1" max="24" value={formData.SleepTime} onChange={handleChange} className={styles.inputField} />
                </div>
              </div>
            </div>

            <hr className={styles.divider} />

            {/* Lifestyle and Conditions */}
            <div className={styles.gridSplit}>
              <div>
                <h3 className={styles.fieldLabel} style={{ textTransform: 'uppercase', color: '#94a3b8', marginBottom: '12px' }}>3. Lifestyle Profile</h3>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Tobacco Smoker?</span>
                  <select name="Smoking" value={formData.Smoking} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Alcohol Intake?</span>
                  <select name="AlcoholDrinking" value={formData.AlcoholDrinking} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Active Physical Habits?</span>
                  <select name="PhysicalActivity" value={formData.PhysicalActivity} onChange={handleChange} className={styles.rowSelect}>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>General Health Rating</span>
                  <select name="GenHealth" value={formData.GenHealth} onChange={handleChange} className={styles.rowSelect}>
                    {['Excellent', 'Very good', 'Good', 'Fair', 'Poor'].map(h => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <h3 className={styles.fieldLabel} style={{ textTransform: 'uppercase', color: '#94a3b8', marginBottom: '12px' }}>4. Medical Markers</h3>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>History of Strokes?</span>
                  <select name="Stroke" value={formData.Stroke} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Diabetic Marker?</span>
                  <select name="Diabetic" value={formData.Diabetic} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                    <option value="No, borderline diabetes">Borderline</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Difficulty Walking?</span>
                  <select name="DiffWalking" value={formData.DiffWalking} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div className={styles.rowItem}>
                  <span className={styles.rowLabel}>Asthma Diagnostic?</span>
                  <select name="Asthma" value={formData.Asthma} onChange={handleChange} className={styles.rowSelect}>
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.actionBar}>
              <button type="button" onClick={handleReset} className={styles.btnReset}>Reset Form</button>
              <button type="submit" disabled={loading} className={styles.btnSubmit}>
                {loading ? <RefreshCw className={styles.spin} style={{ width: '16px', height: '16px' }} /> : 'Execute Diagnostic'}
              </button>
            </div>
          </form>
        </div>

        {/* Output Panel */}
        <div>
          <div className={styles.sidebarCard}>
            <h2 className={styles.sidebarTitle}>Pipeline Output</h2>
            
            {!prediction && !error && !loading && (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>
                  <Activity style={{ width: '24px', height: '24px' }} />
                </div>
                <p className={styles.emptyText}>Awaiting Submission</p>
                <p className={styles.emptySubtext}>Fill parameters and run configuration mapping verification.</p>
              </div>
            )}

            {loading && (
              <div className={styles.emptyState}>
                <RefreshCw className={styles.spin} style={{ width: '32px', height: '32px', color: '#ef4444', marginBottom: '12px' }} />
                <p className={styles.emptyText}>Computing Matrix...</p>
              </div>
            )}

            {error && (
              <div className={styles.alertAmber}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <AlertTriangle style={{ width: '20px', height: '20px', color: '#b45309', flexShrink: 0 }} />
                  <div>
                    <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>Connection Failed</span>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.75rem' }}>{error}</p>
                  </div>
                </div>
              </div>
            )}

            {prediction && (
              <div>
                {prediction.heart_disease_detected ? (
                  <div className={styles.alertRed}>
                    <div className={styles.alertIconRed}>
                      <ShieldAlert style={{ width: '24px', height: '24px' }} />
                    </div>
                    <h3 className={styles.alertHeadingRed}>{prediction.interpreted_result}</h3>
                    <p className={styles.alertText}>Biomarkers strongly align with positive classification parameters.</p>
                  </div>
                ) : (
                  <div className={styles.alertGreen}>
                    <div className={styles.alertIconGreen}>
                      <CheckCircle style={{ width: '24px', height: '24px' }} />
                    </div>
                    <h3 className={styles.alertHeadingGreen}>{prediction.interpreted_result}</h3>
                    <p className={styles.alertTextGreen}>Biomarkers are within regular target baseline ranges.</p>
                  </div>
                )}

                <div className={styles.statsMatrix}>
                  <div className={styles.statRow}>
                    <span className={styles.statLabel}>Model Confidence:</span>
                    <span className={styles.statValue}>{(prediction.confidence_score * 100).toFixed(2)}%</span>
                  </div>
                  <div className={styles.statRow}>
                    <span className={styles.statLabel}>Classification Flag:</span>
                    <span className={styles.codeBadge}>{prediction.prediction_code}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;