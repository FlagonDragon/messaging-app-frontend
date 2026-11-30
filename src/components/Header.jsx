import { useNavigate } from "react-router";

function Header({user, route, chat}) {

  const navigate = useNavigate();

  if (route == 'chats') {

    return(

    <div className="headerContainer chats"> 

      <div className="div1">
        THESE ARE YOUR CHATS
      </div>

      <div 
        className="div2"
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
        <h1>{user.username}</h1>
      </div>

      <div 
        className="div3"
        onClick={() => navigate(`/profile/${user.username}`, { state: {user, chat} } )}
      >
        PROFILE PIC
      </div>
              
    </div>

    )
    
  } else if (route == 'profile') {

  console.log('USER IS');
  console.log(user);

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