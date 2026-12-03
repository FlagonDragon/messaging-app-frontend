function Preview({ username, lastMsg, online }) {

    return(

    <div className="previewContainer">

        <div className="div1">
            <div className="nameContainer">
                <h2>{username}</h2>
                <div className={online ? "online true" : "online"}></div>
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