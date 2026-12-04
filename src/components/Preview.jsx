function Preview({ otherUser, lastMsg, online }) {

    return(

    <div className="previewContainer">

        <div className="div1">
            <div className="nameContainer">
                <h2>{otherUser.username}</h2>
                {/* check if user is online either through prisma DB field (user.online)  or by recent activity (online) */}
          <div className={(otherUser.online || online) ? "online true" : "online"}></div>
            </div>
        </div>

        <div className="div2">

            {lastMsg ? 
            
                (lastMsg.image == true ? 
                    <p>Image</p> 
                    : 
                    <p>{lastMsg.content}</p>
                )
                
                : 
            
                <p></p>
            }

        </div>
        
    </div>

    )

}

export default Preview;