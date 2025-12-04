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
      {props.user.avatarUrl && (<img src={props.user.avatarUrl} />)}
      <h2>{props.user.name}</h2>
      {props.children}
      {props.showEmail && (<p>{props.user.email}</p>)}
      {props.showRole &&(<p>{props.user.role}</p>)}
      {props.onEdit && (<button onClick={() => props.onEdit!(props.user.id)}>Edit</button>)}
    </div>
  );
}
export default UserProfileCard;
  


   
   
  


 

