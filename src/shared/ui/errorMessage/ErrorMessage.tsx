import img from './error.gif';
import './ErrorMessage.css';

export function ErrorMessage() {
  return <img className="error-message" src={img} alt="Error" />;
}
