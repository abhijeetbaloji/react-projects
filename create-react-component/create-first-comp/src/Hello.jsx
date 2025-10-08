function Hello(){
  let myName='Abhi';
  let fullName=()=>{
    return 'Abhi Baloji'
  }

  return <h3>
    Hello this is {fullName()}
  </h3>
}

export default Hello;