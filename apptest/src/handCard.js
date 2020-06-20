import React from 'react';

function Hand(props){
    const {title,text}=props;

    return(
        <div>
            <p>{title}</p>
            <p>{text}</p>
        </div>
    )
}

export default Hand;