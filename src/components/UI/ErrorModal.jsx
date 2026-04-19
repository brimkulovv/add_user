import ReactDOM from 'react-dom';
import Card from './Card';
import Button from './Button';
import classes from './ErrorModal.module.css';
import { Fragment } from 'react';

const ErrorModal = (props) => {
  return (
    <Fragment>
      {ReactDOM.createPortal(
        <div
          className={classes.backdrop}
          onClick={props.onClose}
        />,
        document.getElementById('backdrop-root')
      )}

      {ReactDOM.createPortal(
        <Card className={classes.modal}>
          <header className={classes.header}>
            <h2>{props.title}</h2>
          </header>

          <main className={classes.content}>
            <p>{props.message}</p>
          </main>

          <footer className={classes.actions}>
            <Button onClick={props.onConfirm}>ДА</Button>
            <Button onClick={props.onClose}>НЕТ</Button>
          </footer>
        </Card>,
        document.getElementById('modal-root')
      )}
    </Fragment>
  );
};

export default ErrorModal;