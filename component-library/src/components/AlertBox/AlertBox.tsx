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
    <div className={`alert-type-alert-${props.type}`}></div> // alert box prop
    <h1 className='textone'>{props.message}</h1>             // alert box message
    {props.onClose && (<button className="button" onClick={props.onClose}>Your age</button>)}  // button to show message
    {props.children} // prop for extra information
    </>
  );
}
export default AlertBox;