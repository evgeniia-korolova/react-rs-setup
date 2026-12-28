import img from './error.gif';
import './ErrorMessage.css';

type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="error-message">
      <img className="error-message__image" src={img} alt="" />
      <p className="error-message__text">{message}</p>
    </div>
  );
}
