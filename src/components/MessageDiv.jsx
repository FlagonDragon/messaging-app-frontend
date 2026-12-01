function MessageDiv({message, localUser}) {

  console.log(message);
  

  return(

  <div className={localUser ? "message userMessage" : "message otherUserMessage"}> 

    <div>{message.content}</div>
    <div>{message.timestamp}</div>
      
  </div>

  )

}

export default MessageDiv;