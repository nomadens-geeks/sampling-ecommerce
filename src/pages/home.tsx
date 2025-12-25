import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from '../features/counterSlice';
import { store } from '../app/store'; 


const Home: React.FC = () => {
  // 1. Get the current count from Redux state
  const count = useSelector((state: store) => state.counter.value);
  
  // 2. Get the dispatch function to send actions
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Berikut Home Test Preview Terkait Task yang di berikan.</p>
    </div>
  );
};

export default Home;