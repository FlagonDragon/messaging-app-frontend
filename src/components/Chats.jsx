import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Preview from "./Preview";
import Header from "./Header";

const userId = localStorage.getItem('id');

async function fetchLocalUser() {

  const localUsername = localStorage.getItem('user');

  try {

  const response = await fetch(`https://messaging-app-f3bk.onrender.com/user/${localUsername}`)

  let userData = await response.json();

  return userData;

  } catch (error) {

    console.log(error);

  }

};

async function fetchChats() {

  try {

  console.log(userId);
  
  const response = await fetch(`https://messaging-app-f3bk.onrender.com/user-chats/2`);

  let chatsData = await response.json();
  
  return chatsData;

  } catch (error) {

    console.log(error);

  }

};

function Chats() {
  const [chats, setChats] = useState(null);
  const [localUser, setLocalUser] = useState(null);

  const navigate = useNavigate();

  const handleClick = (chatId , state) => {
    navigate(`/chats/${chatId}`, { state });
  }
  
  function findOtherUser(arr) {

    var otherUser;

    arr.forEach(user => {

      if (user.id != userId) {
        otherUser = user;
        return;
      }

    });
    
    return otherUser;

  }

  useEffect(() => {
  
    async function setUpWrapper() {

      try {        

        const chatData = await fetchChats();
        const userData = await fetchLocalUser();
        
        setChats(chatData);
        setLocalUser(userData);

        
      } catch (error) {
        console.error(error);
      }

    }

    setUpWrapper();
  
  }, [])

  console.log(chats);
  console.log(localUser);
 
  return(
  <>

    <Header route='chats' user={localUser}></Header>

    <div className="chatsContainer">

    {chats && chats.map(chat => {

      let otherUser = findOtherUser(chat.users);

      let online = false;

      let lastMsg;

      // find last message for preview
      if (chat.messages.length > 0) {

        lastMsg = chat.messages[chat.messages.length-1];

      }


      // find last otherUser message to calculate if still online
      if (chat.messages.length > 0) {

        let reversedMessages = [...chat.messages]

        reversedMessages = reversedMessages.reverse();

        console.log(chat.messages);
        console.log(reversedMessages);

        function checkLast(message) {
          return message.username == otherUser.username;
        }

        let lastOtherMsg = reversedMessages.find(checkLast);

        if (lastOtherMsg) {

          console.log('last other user msg ');
          console.log(lastOtherMsg);

          let lastMsgTime = lastOtherMsg.timestamp;
          let lastTimeParsed = Date.parse(lastMsgTime);

          console.log(lastMsgTime);
          
          let currentTime = new Date();

          let timeDiff = (currentTime - lastTimeParsed) / 1000;
          
          console.log(timeDiff);

          if (timeDiff < 600) {
            online = true;
          }

        }

      }
      
      return (
      
        <div 
          key={otherUser.username} 
          onClick={() => {handleClick(chat.id, {chat: chat, otherUser: otherUser, online: online})}}
        >

          <Preview username={otherUser.username} lastMsg={lastMsg} online={online}></Preview>

        </div>

      )

    })}

    </div>

  </>
  )
    
}

export default Chats;