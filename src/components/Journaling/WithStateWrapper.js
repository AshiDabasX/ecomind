// src/components/Journaling/WithStateWrapper.js

import React from 'react';
import { useLocation } from 'react-router-dom';
import PersonalizedPromptsPage from './PersonalizedPromptsPage';

const WithStateWrapper = () => {
  const location = useLocation();
  const prompts = location.state?.prompts || [];

  return <PersonalizedPromptsPage prompts={prompts} />;
};

export default WithStateWrapper;