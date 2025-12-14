import React from 'react';
import { HabitProvider } from './contexts/HabitContext';
import Layout from './components/Layout';
import Header from './components/Header';
import AddHabitForm from './components/AddHabitForm';
import HabitList from './components/HabitList';
import SummaryCard from './components/SummaryCard';
import WeeklyOverview from './components/WeeklyOverview';
import Inspiration from './components/Inspiration';

function App() {
  return (
    <HabitProvider>
      <Layout>
        <Header />
        <Inspiration />
        <SummaryCard />
        <AddHabitForm />
        <HabitList />
        <WeeklyOverview />
      </Layout>
    </HabitProvider>
  );
}

export default App;
