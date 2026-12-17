import { render } from 'preact';
import { Reef } from './art/Reef';
import { App } from './App';
import './styles.css';

render(
  <>
    <App />
    <Reef />
  </>,
  document.getElementById('app')!,
);
