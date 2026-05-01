import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import MainContent from './Main'; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <QueryClientProvider client={queryClient}>
    <App />
    <MainContent /> 
  </QueryClientProvider>
);