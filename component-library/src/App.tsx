import AlertBox from "./components/AlertBox/AlertBox";
import UserProfileCard from "./components/UserProfileCard/UserProfileCard";
import "./App.css";


function App() {
  const weirdoUser = {
    id: "twoifour",
    name: "Luke",
    email: "Lukeskywalker@yourdaddy.com",
    role: "Jedi-master",
    avatarUrl: "React_labs/component-library/src/components/UserProfileCard/lil-ron.png"
  }


  return (
    <>
     <AlertBox
     type="success"
     message="You made it to adulthood!"
     onClose={() => alert('Youre eighteen')}>
      <p>You made it!</p>
     </AlertBox>
     <AlertBox
     type="warning"
     message="You still living with your mother."
     onClose={() => alert('Youre thirty')}>
     <p>Get it together!</p>
     </AlertBox>
     <AlertBox
     type="error"
     message="Help your mother pay the bills."
     onClose={() => alert('thirty-five')}>
     <p>Get it together!</p>
     </AlertBox>
     <AlertBox
     type="info"
     message="Success is proprotional to your level of effort."
     onClose={() => alert('forty')}>
     <p>Your welcome!</p>
     </AlertBox>
     <UserProfileCard
      user={weirdoUser}
      showEmail={true}
      showRole={true}
      onEdit={(userId) => alert(`Edit user id: ${userId}`)}>
      <p>MySpace user profile</p>
      </UserProfileCard>

    
      
     </>
  );
}

export default App;
