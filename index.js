const Box = props => {
  //  Write your code here.
  const {colors, message} = props
  return (
    <div className={colors}>
      <p>{message}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='container'>
    <div className='centerAlign'>
      <h1 className='heading'>Boxes</h1>
    </div>

    <div className='boxContainer'>
      <Box colors='small' message='Small' />
      <Box colors='medium' message='Medium' />
      <Box colors='large' message='Large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
