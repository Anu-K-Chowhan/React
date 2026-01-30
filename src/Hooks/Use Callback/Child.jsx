import react from 'react';

const Child=({learning})=>{
    console.log("can you see me  i am in child component");

    return(
        <div>Child</div>
    );
};

export default React.memo(Child);