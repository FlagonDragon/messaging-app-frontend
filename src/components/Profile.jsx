import { useState } from "react";
import { useLocation } from "react-router";
import Header from "./Header";

function Profile() {
  const user = useLocation().state.user;
  const chat = useLocation().state.chat;

  const [status, setStatus] = useState(user.username);
  
  if (user) {

    if (user.id == localStorage.getItem('id')) {

      return(

      <div className="profileContainer">

        <Header user={user} route='profile' chat={chat}></Header>

        <div className="profileGrid">

          <div className="profName"><h1>{user.username}</h1></div>

          <div className="profStatus">

            <textarea 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >{status}</textarea>

            <div><button 
              className="profBtn"
              onClick={() => console.log(status)}
            >Update Profile</button></div>

          </div>

        </div>

        
        
      </div>

      )

    } else {

      return(

      <div className="profileContainer">

        <Header user={user} route='profile' chat={chat}></Header>

        <div className="profileGrid">

          <div className="profName"><h1>{user.username}</h1></div>
          <div className="profStatus">description</div>

        </div>
        
      </div>

      )
    }
  }
}

export default Profile;