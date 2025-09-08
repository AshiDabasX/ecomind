// src/App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import ThemeSelector from './components/ThemeSelector';
import Dashboard from './components/Dashboard';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import './App.css';

// Journaling Components
import JournalingDashboard from './components/Journaling/JournalingDashboard';
import StartJournaling from './components/Journaling/StartJournaling';
import ShadowWork from './components/Journaling/ShadowWork';
import JournalEntryPage from './components/Journaling/JournalEntryPage';
import JournalPrompts from './components/Journaling/JournalPrompts';
import ChatAboutFeelings from './components/Journaling/ChatAboutFeelings';
import JournalGeneratedPrompts from './components/Journaling/JournalGeneratedPrompts';
import PersonalizedPrompts from './components/Journaling/PersonalizedPrompts';
import AnalyzeResult from './components/Journaling/AnalyzeResult';
import SavedJournals from './components/Journaling/SavedJournals';
import FullJournalView from './components/Journaling/Final FullJournalView';

// Shadow Work Subsections
import InnerChild from './components/Journaling/ShadowWork/InnerChild';
import ChildhoodPatterns from './components/Journaling/ShadowWork/ChildhoodPatterns';
import EmotionalBlocks from './components/Journaling/ShadowWork/EmotionalBlocks';
import InnerChildPrompts from './components/Journaling/ShadowWork/InnerChildPrompts';
import ChildhoodPatternsPrompts from './components/Journaling/ShadowWork/ChildhoodPatternsPrompts';
import EmotionalBlocksPrompts from './components/Journaling/ShadowWork/EmotionalBlocksPrompts';

// tests
import TestsDashboard from './components/PsychologicalTests/TestsDashboard';
import BigFiveTest from './components/PsychologicalTests/BigFiveTest';
import TestResult from './components/PsychologicalTests/TestResult';
import PHQ9Test from './components/PsychologicalTests/PHQ9Test';
import GAD7Test from './components/PsychologicalTests/GAD7Test';
import DASS21Test from './components/PsychologicalTests/DASS21Test';
import EnneagramTest from './components/PsychologicalTests/EnneagramTest';
import AttachmentStyleTest from './components/PsychologicalTests/AttachmentStyleTest';
import CognitiveDistortionTest from './components/PsychologicalTests/CognitiveDistortionTest';
import CognitiveDistortionExercise from './components/PsychologicalTests/CognitiveDistortionExercise';
import CognitiveDistortionPage from './components/PsychologicalTests/CognitiveDistortionPage';
import SelfCompassionTest from './components/PsychologicalTests/SelfCompassionTest';
import ValuesAssessmentTest from './components/PsychologicalTests/ValuesAssessmentTest';
import LifeSatisfactionTest from './components/PsychologicalTests/LifeSatisfactionTest';
import BurnoutProductivityTest from './components/PsychologicalTests/BurnoutProductivityTest';

// mindfulness
import MindfulnessHome from './components/Mindfulness/MindfulnessHome';
import BreathingHome from "./components/Mindfulness/BreathingHome";
import BoxBreathing from "./components/Mindfulness/Breathing/BoxBreathing";
import FourSevenEight from "./components/Mindfulness/Breathing/FourSevenEight";
import DeepBreathing from "./components/Mindfulness/Breathing/DeepBreathing";
import GroundingHome from "./components/Mindfulness/Grounding/GroundingHome";
import FiveFourThreeTwoOne from "./components/Mindfulness/Grounding/FiveFourThreeTwoOne";
import BodyScan from "./components/Mindfulness/Grounding/BodyScan";
import BrainDump from './components/Mindfulness/Grounding/BrainDump';
import SavedDumps from "./components/Mindfulness/Grounding/SavedDumps";
import BrainDumpDetail from './components/Mindfulness/Grounding/BrainDumpDetail';

import WorryJournal from './components/Journaling/WorryJournal';
import WorryAnalysis from './components/Journaling/WorryAnalysis';
import WorryJournalSaved from './components/Journaling/WorryJournalSaved';
import WorryJournalDetails from './components/Journaling/WorryJournalDetails';

import SleepJournal from './components/Journaling/SleepJournal';
import SleepJournalDetails from './components/Journaling/SleepJournalDetails';
import SleepJournalSaved from './components/Journaling/SleepJournalSaved';

import MoodCheckinPage from './components/MoodCheckIn/MoodCheckinPage';
import MoodReflectionPage from './components/MoodCheckIn/MoodReflectionPage';
import MoodSummaryPage from './components/MoodCheckIn/MoodSummaryPage';
import MoodSelector from "./components/MoodCheckIn/MoodSelector";
import ActivityTags from "./components/MoodCheckIn/ActivityTags";
import JournalInput from "./components/MoodCheckIn/JournalInput";
import SaveCheckInButton from "./components/MoodCheckIn/SaveCheckInButton";
import ViewSaved from './components/MoodCheckIn/ViewSaved';



import JournalAnalysis from './components/Journaling/JournalAnalysis';
import ViewSavedJournals from './components/Journaling/ViewSavedJournals';

function AppContent() {
  const { theme, themes } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [themeSelected, setThemeSelected] = useState(false);
  const [fadeClass, setFadeClass] = useState('fade-in');

  const selectedTheme = themes[theme];

  const handleDone = () => {
    setFadeClass('fade-out');
    setTimeout(() => {
      setThemeSelected(true);
      setFadeClass('fade-in');
    }, 600); // Match with CSS transition time
  };

  return (
    <Router>
      <div className="app-wrapper">
        {/* Background Image */}
        <div
          className="background-image"
          style={{
            backgroundImage: `url(${process.env.PUBLIC_URL + selectedTheme.backgroundImage}?${new Date().getTime()})`,
          }}
        />
        <div className="glass-blur-overlay" />

        {/* App Content */}
        <div className={`app-content ${fadeClass}`}>
          {!themeSelected ? (
            <>
              {/* Sidebar Toggle Button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="sidebar-toggle"
                style={{
                  border: `1px solid ${selectedTheme.accentColor}`,
                  color: selectedTheme.accentColor,
                }}
              >
                {sidebarOpen ? 'Close' : 'Select Theme'}
              </button>

              {/* Sidebar */}
              <aside
                className="theme-sidebar glassmorphic"
                style={{
                  backgroundImage: `url(${process.env.PUBLIC_URL + selectedTheme.backgroundImage}?${new Date().getTime()})`,
                  left: sidebarOpen ? '0' : '-280px',
                  borderRight: `1px solid ${selectedTheme.accentColor}`,
                  color: selectedTheme.accentColor,
                }}
              >
                <h2>🌟 Themes</h2>
                <ThemeSelector />
                <button onClick={handleDone} className="done-button">
                  Done
                </button>
                <button
                  className="close-sidebar"
                  onClick={() => setSidebarOpen(false)}
                  style={{
                    marginTop: '10px',
                    color: selectedTheme.accentColor,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                  }}
                >
                  ❌ Close Sidebar
                </button>
              </aside>

              {/* Main UI */}
              <main className="theme-content">
                <h1 className="title-gradient">Echo Mind</h1>
                <p className="quote">{selectedTheme.quote}</p>
                <div className={`motif motif-${theme}`} />
                <div className="surprise-element" />
              </main>
            </>
          ) : (
            <Routes>
              {/* Main Dashboard Route */}
              <Route path="/" element={<Dashboard onResetTheme={() => setThemeSelected(false)} />} />

              {/* Journaling Routes */}
              <Route path="/journaling" element={<JournalingDashboard />} />
              <Route path="/journaling/start" element={<StartJournaling />} />
              <Route path="/journaling/shadow" element={<ShadowWork />} />
              <Route path="/journaling/analyzer" element={<JournalEntryPage />} />
              <Route path="/journaling/analyzer/result" element={<AnalyzeResult />} />
              <Route path="/journaling/analyzer/saved" element={<SavedJournals />} />
              <Route path="/journaling/prompts" element={<JournalPrompts />} />
              <Route path="/journaling/feelings" element={<ChatAboutFeelings />} />
              <Route path="/journaling/prompts/generated" element={<JournalGeneratedPrompts />} />
              <Route path="/journaling/personalized-prompts" element={<PersonalizedPrompts />} />
              <Route path="/journaling/analyzer/view/:entryIndex" element={<FullJournalView />} />
              

              {/* Shadow Work Subsections */}
              <Route path="/journaling/shadow/inner-child" element={<InnerChild />} />
              <Route path="/journaling/shadow/patterns" element={<ChildhoodPatterns />} />
              <Route path="/journaling/shadow/blocks" element={<EmotionalBlocks />} />
              
              {/* New Route for View Generated Prompts */}
              <Route path="/journaling/shadow/inner-child/prompts" element={<InnerChildPromptsWrapper />} />
              <Route path="/journaling/shadow/childhood-patterns/prompts" element={<ChildhoodPatternsPrompts />} />
              <Route path="/journaling/shadow/emotional-blocks/prompts" element={<EmotionalBlocksPrompts />} />
              
              <Route path="/psychological-tests" element={<TestsDashboard />} />
              <Route path="/tests/big-five" element={<BigFiveTest />} />
              <Route path="/tests/results" element={<TestResult />} />
              <Route path="/tests/phq9" element={<PHQ9Test />} />
              <Route path="/tests/gad7" element={<GAD7Test />} />
              <Route path="/tests/dass21" element={<DASS21Test />} />
              <Route path="/tests/enneagram" element={<EnneagramTest />} />
              <Route path="/tests/attachment-style" element={<AttachmentStyleTest />} />
              <Route path="/tests/cognitive-distortion" element={<CognitiveDistortionTest />} />
              <Route path="/tests/cognitive-distortion" element={<CognitiveDistortionExercise />} />
              <Route path="/cognitive-distortion" element={<CognitiveDistortionPage />} />
              <Route path="/tests/self-compassion" element={<SelfCompassionTest />} />
              <Route path="/tests/values-assessment" element={<ValuesAssessmentTest />} />
              <Route path="/tests/life-satisfaction" element={<LifeSatisfactionTest />} />
              <Route path="/tests/bpi" element={<BurnoutProductivityTest />} />
              
              <Route path="/mindfulness" element={<MindfulnessHome />} />
              <Route path="/mindfulness/breathing" element={<BreathingHome />} />
              <Route path="/mindfulness/breathing/box" element={<BoxBreathing />} />
              <Route path="/mindfulness/breathing/478" element={<FourSevenEight />} />
              <Route path="/mindfulness/breathing/deep" element={<DeepBreathing />} />
              <Route path="/mindfulness/grounding" element={<GroundingHome />} />
              <Route path="/mindfulness/grounding/54321" element={<FiveFourThreeTwoOne />} />
              <Route path="/mindfulness/grounding/brain-dump" element={<BrainDump />} />
              <Route path="/mindfulness/grounding/body-scan" element={<BodyScan />} />
              <Route path="/mindfulness/brain-dumps" element={<SavedDumps />} />
              <Route path="/mindfulness/brain-dump/:timestamp" element={<BrainDumpDetail />} />

              <Route path="/journaling/worry" element={<WorryJournal />} />
              <Route path="/journaling/worry-analysis" element={<WorryAnalysis />} /> 
              <Route path="/journaling/worry-journal-saved" element={<WorryJournalSaved />} /> 
              <Route path="/journaling/worry-journal-details/:entryIndex" element={<WorryJournalDetails />} />

              <Route path="/journaling/sleep" element={<SleepJournal />} />
              <Route path="/journaling/sleep-journal-saved" element={<SleepJournalSaved />} />
              <Route path="/journaling/sleep-journal-details/:entryIndex" element={<SleepJournalDetails />} />

              <Route path="/mood-check-in" element={<MoodCheckinPage />} />
              <Route path="/mood-reflection" element={<MoodReflectionPage />} />
              <Route path="/mood-summary" element={<MoodSummaryPage />} />
              <Route path="/mood-check-in/selection" element={<MoodSelector />} />
              <Route path="/mood-check-in/activities" element={<ActivityTags />} />
              <Route path="/mood-check-in/journal" element={<JournalInput />} />
              <Route path="/mood-check-in/save" element={<SaveCheckInButton />} />
              <Route path="/mood-checkin/view-saved" element={<ViewSaved />} />

              <Route path="/journal-analysis" element={<JournalAnalysis />} />
              <Route path="/view-saved-journals" element={<ViewSavedJournals />} />
   


              

            </Routes>
          )}
        </div>
      </div>
    </Router>
  );
}

// Wrapper for passing prompts from state
function InnerChildPromptsWrapper() {
  const location = useLocation();
  const prompts = location.state?.prompts || [];

  return <InnerChildPrompts prompts={prompts} />;
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
