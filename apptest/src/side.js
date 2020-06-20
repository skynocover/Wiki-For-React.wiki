import React from 'react';

class InputText extends React.Component{
    constructor(props){
        super(props);
        this.state ={
            input:[],
        }
    }
   
    changetxt = (e) =>{
        this.state.input.push(e.target.value);
        this.setState(
            {input:this.state.input}
        )

        console.log(e.target.value)
        return
    }
    render(){
        const data = this.state.input.map((input, index)=>{
            return <li key={index}>{input}</li>
        })
        return(
            <div>
                <ul>
                    {data}
                </ul>
                <h4>{this.state.input}</h4>
                <input type="text" onChange={this.changetxt}></input>
            </div>
        );
    }
}

export default InputText;