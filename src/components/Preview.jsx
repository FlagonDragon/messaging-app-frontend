function Preview({ username, lastMsg }) {

    return(

    <div className="previewContainer">

        <div className="div1">
            <div className="nameContainer">
                <h2>{username}</h2>
                <div className="online"></div>
            </div>
        </div>

        <div className="div2">
            <p>{lastMsg.content}</p>
        </div>
        
    </div>

    )

}

export default Preview;