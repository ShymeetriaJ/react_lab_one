 import React from 'react';

export type AlertType = 'success' | 'error' | 'warning' | 'info';
 
export interface AlertBoxProp {
  type: AlertType;
  message: string;
  onClose?: () => void;
  children?: React.ReactNode;
}
function AlertBox(props: AlertBoxProp) {
  return (
    <>
    <div className="alert-type"></div>
    <h1>{props.message}</h1>

    {props.onClose && (<button className="button" onClick={props.onClose}>Your age</button>)}
    {props.children}
    </>
  );
}
export default AlertBox;