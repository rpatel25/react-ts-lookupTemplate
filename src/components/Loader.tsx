
import React from 'react'

type LoaderProps = { isLoading: boolean }

const Loader: React.FC<LoaderProps> = ({ isLoading }) => {
  return <>{isLoading ? <p>Loading...</p> : <p>Data Loaded!</p>}</>
}

export default Loader
