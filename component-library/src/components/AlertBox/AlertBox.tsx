
export type AlertType = 'success' | 'error' | 'warning' | 'info';
 
export interface AlertBoxProps {
  alertType: AlertType;
  message: string;
  onClose?: () => void;
  children?: React.ReactNode;
}
export default function AlertBox({ alertType, message, onClose, children }: AlertBoxProps) {

  return (
    <>
    <p>{message}(type: {alertType})</p>
    {children}
    <button type="button" onClick={onClose}>Close</button>
    </>
  );
}
 