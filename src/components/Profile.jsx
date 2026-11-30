import { useLocation } from "react-router";
import Header from "./Header";

function Profile() {

  const user = useLocation().state.user;
  const chat = useLocation().state.chat;

  console.log('user is:');
  console.log(user);

  console.log('chatId is:');
  console.log(chat);
  
  if (user) {
  return(

  <div className="profileContainer">

    <Header user={user} route='profile' chat={chat}></Header>

    <div>
      HEY FELLA, THIS IS {user.username}'s PROFILE PAGE'
    </div>

    <div>LETS GOOOOOOOOOOOOOO</div>
    
  </div>

  )
  }

}

export default Profile;