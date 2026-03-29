import React from 'react';

const Select = (props) => {
    return (
        <>
            <select name="" id="">
                {props.option.map(item => <option>{item}</option>)  }
            </select>
        </>
        
    );
}

export default Select;

