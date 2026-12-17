import { render } from 'preact';
import { Reef } from './art/Reef';
import { App } from './App';
import './styles.css';
import { registerServiceWorker } from './register-sw';

render(
  <>
    <App />
    <Reef />
  </>,
  document.getElementById('app')!,
);

registerServiceWorker();
