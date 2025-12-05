export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}
export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}
function UserProfileCard(props: UserProfileCardProps) {
  return (
    <div className="user-profile-card">
      {props.user.avatarUrl && (<img src={props.user.avatarUrl} />)} //prop to add picture
      <h2>{props.user.name}</h2>.         //prop to show user name
      {props.children}                   //prop for additional information
      {props.showEmail && (<p>{props.user.email}</p>)} //prop for showing email
      {props.showRole &&(<p>{props.user.role}</p>)}  //prop for showing the users role
      {props.onEdit && (<button onClick={() => props.onEdit!(props.user.id)}>Edit</button>)} //prop for button to edit user information
    </div>
  );
}
export default UserProfileCard;
  


   
   
  


 

