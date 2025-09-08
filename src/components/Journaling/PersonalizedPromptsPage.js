import React, { useEffect, useState } from 'react';
import PersonalizedPromptsPage from './PersonalizedPromptsPage';
import { getPersonalizedPromptFromAI } from '../AI/AI';

const PersonalizedPromptContainer = () => {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPrompts = async () => {
    try {
      setLoading(true);
      const result = await getPersonalizedPromptFromAI();
      setPrompts(Array.isArray(result) ? result : [result]); // in case AI returns single string
    } catch (error) {
      console.error('Failed to fetch personalized prompts:', error);
      setPrompts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  if (loading) {
    return (
      <div className="shadow-work-page">
        <p>🔄 Generating your personalized prompts...</p>
      </div>
    );
  }

  return <PersonalizedPromptsPage prompts={prompts} />;
};

export default PersonalizedPromptContainer;