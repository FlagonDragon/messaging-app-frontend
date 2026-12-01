import { useState } from "react";
import { useNavigate } from "react-router";

async function createChat(newUser) {

  let localUser = localStorage.getItem('user');

  console.log(localUser);
  console.log(newUser);  

  try {

  const response = await fetch("https://messaging-app-f3bk.onrender.com/chat", {
    method: "POST",
    body: JSON.stringify({ username1: localUser, username2: newUser }),
    headers: {
      'Content-type': 'application/json', 
      // 'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let chat = await response.json();

  console.log(chat);

  } catch (error) {

    console.log(error);

  }

}

function Header({user, route, chat, online}) {
  const [showInput, setShowInput] = useState(false);
  const [newUser, setNewUser] = useState('');
  
  const navigate = useNavigate();

  if (route == 'chats') {

    return(

    <div className="headerContainer chats">
      
      {showInput ?

        <div className="div1" >

          <form onSubmit={e => e.preventDefault()}>

            <label> Add username: {' '}
              <input 
                name="newUser" 
                type="text"
                value={newUser}
                onChange={(e) => setNewUser(e.target.value)}
              />
            </label>

            <button
              type='submit'
              onClick={async () => {
                await createChat(newUser);
                setNewUser('');
                setShowInput(false);
                location.reload();
              }}
            >Submit</button>

          </form>

        </div>

      : 

        <div 
          className="div1"
        >

          <button
            onClick={() => setShowInput(true)}
          >Create chat</button>

        </div>

      }

      <div className="div2">
        THESE ARE YOUR CHATS
      </div>

      <div 
        className="div3"
        onClick={() => navigate(`/profile/${user.username}`, { state: {user: user} } )}
      >
        YOUR PROFILE
      </div>
              
    </div>

    )

  } else if (route == 'chat') {

    return(

    <div className="headerContainer chat"> 

      <div 
        className="div1"
        onClick={() => navigate(`/chats`)}
      >
        «
      </div>

      <div className="div2">
        <div className="nameContainer">
          <h1>{user.username}</h1>
          <div className={online ? "online true chat" : "online chat"}></div>
        </div>
      </div>

      <div 
        className="div3"
        onClick={() => navigate(`/profile/${user.username}`, { state: {user, chat} } )}
      >
        Profile
      </div>
              
    </div>

    )
    
  } else if (route == 'profile') {

    return(

    <div className="headerContainer profile"> 

      <div 
        className="div1"
        onClick={() => {

          if (user.id == localStorage.getItem('id')) {
            navigate(`/chats`);
          } else {
            navigate(`/chats/${chat.id}`, { state: {otherUser: user, chat} });
          }

        }}
      >
        «
      </div>

      <div className="div2">
        BLANK SPACE IG
      </div>
              
    </div>

    )
    
  }

}

export default Header;